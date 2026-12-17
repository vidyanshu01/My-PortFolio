export interface ApiSourceCitation {
  source: string;
  section: string;
  similarity: number;
}

export interface HealthResponse {
  status: string;
  database: string;
  pgvector: boolean;
}

export interface ChatDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
}

export interface ChatArchitectureDiagram {
  title: string;
  summary?: string;
  designed_by_ai?: boolean;
  nodes: ChatDiagramNode[];
}

export interface SessionHistoryMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ApiSourceCitation[] | null;
  diagram?: ChatArchitectureDiagram | null;
  created_at: string;
}

export interface SessionHistoryResponse {
  session_id: string;
  created_at: string;
  messages: SessionHistoryMessage[];
}

export interface ContactPayload {
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactResult {
  id: string;
  status: string;
  message: string;
  created_at: string;
}

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
}

export async function checkBackendHealth(
  signal?: AbortSignal
): Promise<HealthResponse | null> {
  const base = getApiBaseUrl();
  if (!base) return null;

  const response = await fetch(`${base}/api/v1/health`, {
    method: "GET",
    signal,
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }
  return (await response.json()) as HealthResponse;
}

export async function fetchChatSessionHistory(
  sessionId: string
): Promise<SessionHistoryResponse | null> {
  const base = getApiBaseUrl();
  if (!base) return null;

  const response = await fetch(`${base}/api/v1/chat/sessions/${sessionId}`, {
    method: "GET",
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Failed to load session history (${response.status})`);
  }
  return (await response.json()) as SessionHistoryResponse;
}

export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactResult> {
  const base = getApiBaseUrl();
  if (!base) {
    throw new Error("Backend API URL is not configured.");
  }

  const response = await fetch(`${base}/api/v1/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    if (response.status === 429) {
      throw new Error("Too many messages sent. Please wait a minute and try again.");
    }
    throw new Error(
      errBody?.detail || `Request failed with status ${response.status}.`
    );
  }

  return (await response.json()) as ContactResult;
}

interface StreamChatParams {
  message: string;
  sessionId?: string | null;
  signal?: AbortSignal;
  onSession: (sessionId: string) => void;
  onToken: (token: string) => void;
  onDone: (meta: {
    grounded: boolean;
    sources: ApiSourceCitation[];
    diagram?: ChatArchitectureDiagram | null;
  }) => void;
}

export async function streamRecruiterChat({
  message,
  sessionId,
  signal,
  onSession,
  onToken,
  onDone,
}: StreamChatParams): Promise<void> {
  const base = getApiBaseUrl();
  if (!base) {
    throw new Error("Backend API URL (NEXT_PUBLIC_API_URL) is not configured.");
  }

  const response = await fetch(`${base}/api/v1/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      message,
      session_id: sessionId || null,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    if (response.status === 429) {
      throw new Error("Rate limit reached. Please wait a few seconds before asking again.");
    }
    if (response.status === 503) {
      throw new Error(
        errBody?.detail ||
          "AI provider is not configured on the backend yet (check GEMINI_API_KEY)."
      );
    }
    throw new Error(errBody?.detail || `Chat API returned status ${response.status}.`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/event-stream") || !response.body) {
    const json = await response.json();
    if (json.session_id) onSession(json.session_id);
    if (json.answer) onToken(json.answer);
    onDone({
      grounded: Boolean(json.grounded),
      sources: Array.isArray(json.sources) ? json.sources : [],
      diagram: json.diagram ?? null,
    });
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";

    for (const frame of frames) {
      const lines = frame.split("\n");
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const rawJson = line.slice(5).trim();
        if (!rawJson) continue;

        let event: {
          type?: string;
          session_id?: string;
          content?: string;
          grounded?: boolean;
          sources?: ApiSourceCitation[];
          diagram?: ChatArchitectureDiagram | null;
          detail?: string;
        };
        try {
          event = JSON.parse(rawJson);
        } catch {
          continue;
        }

        if (event.type === "session" && event.session_id) {
          onSession(event.session_id);
        } else if (event.type === "token" && event.content) {
          onToken(event.content);
        } else if (event.type === "error") {
          throw new Error(event.detail || "Streaming error occurred.");
        } else if (event.type === "done") {
          if (event.session_id) onSession(event.session_id);
          onDone({
            grounded: Boolean(event.grounded),
            sources: Array.isArray(event.sources) ? event.sources : [],
            diagram: event.diagram ?? null,
          });
        }
      }
    }
  }
}
