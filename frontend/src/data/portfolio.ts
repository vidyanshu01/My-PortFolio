import type {
  CertificationItem,
  JourneyMilestone,
  ProjectItem,
  SkillCategory,
} from "@/types/portfolio";

export const PERSONAL_INFO = {
  name: "Vidyanshu Kushawaha",
  roleHeadline: "AI Engineer | Agentic AI | Machine Learning | Python Backend",
  location: "Prayagraj, Uttar Pradesh, India",
  email: "vidy0nshu@gmail.com",
  githubProfile: "https://github.com/vidyanshu01",
  linkedinProfile: "https://www.linkedin.com/in/vidyanshu-kushawaha-551a6a2a7",
  heroIntro:
    "I build intelligent applications using Artificial Intelligence, Machine Learning, LLMs, Agentic Systems, and scalable Python backends. I enjoy transforming complex problems into practical software solutions.",
  aboutParagraphs: [
    "I am a B.Tech Computer Science and Engineering undergraduate specializing in Data Science at KCC Institute of Technology and Management (Dr. A.P.J. Abdul Kalam Technical University, Lucknow), maintaining a 7.43 CGPA. My academic foundation in algorithms, statistical analysis, and data engineering sparked a deep focus on building AI systems that work reliably outside notebooks.",
    "Over time, my work expanded from training classical machine learning and NLP models to designing production-oriented Python backends with FastAPI, PostgreSQL, Docker, and cloud object storage. Deploying services like CloudImage taught me how authentication, data validation, containerization, and CI pipelines turn models and logic into usable software.",
    "Today, I focus on Generative AI, Retrieval-Augmented Generation (RAG), and Agentic AI architectures using LangGraph and pgvector. My goal is to grow as an AI Engineer capable of designing, deploying, and maintaining end-to-end intelligent systems.",
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    specialization: "Data Science",
    institution: "KCC Institute of Technology and Management",
    campusLocation: "Greater Noida",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    duration: "2023 – 2027",
    cgpa: "7.43 / 10",
  },
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description:
      "Core systems and application languages for backend services, data pipelines, and algorithmic problem solving.",
    iconName: "code",
    skills: ["Python", "C", "C++"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "End-to-end modeling across classical ML, deep learning, NLP, LLM orchestration, and retrieval systems.",
    iconName: "brain",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Generative AI",
      "LLMs",
      "RAG",
      "LangGraph",
      "Scikit-learn",
      "TensorFlow / Keras",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "API design, relational data modeling, authentication, and server-side Python engineering.",
    iconName: "server",
    skills: ["FastAPI", "Flask", "REST APIs", "PostgreSQL", "SQL"],
  },
  {
    id: "infra",
    title: "AI Infrastructure & Tools",
    description:
      "Vector storage, containerization, experiment tracking, CI automation, and interactive interfaces.",
    iconName: "wrench",
    skills: [
      "pgvector",
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "MLflow",
      "Streamlit",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "agentx",
    title: "AgentX",
    shortTag: "Agentic RAG Framework",
    category: "Agentic AI / RAG / LLM Applications",
    status: "In Development",
    summary:
      "An enterprise-oriented Agentic AI framework designed to build intelligent systems capable of document understanding, retrieval, and context-aware question answering.",
    problemStatement:
      "Standard LLM chat interfaces struggle with private enterprise documents—producing hallucinated answers, missing citations, and lacking structured orchestration between retrieval and reasoning steps.",
    solution:
      "AgentX separates document ingestion, vector indexing, and stateful agent execution into a modular FastAPI + LangGraph architecture backed by PostgreSQL and pgvector, enabling grounded multi-step retrieval and transparent answers.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "LangGraph",
      "LLMs",
      "Streamlit",
    ],
    architectureNodes: [
      { id: "ui", label: "Streamlit UI", sublabel: "Document & Query Client" },
      { id: "api", label: "FastAPI Service", sublabel: "Modular REST Endpoints" },
      { id: "ingest", label: "Ingestion Pipeline", sublabel: "Chunking & Embeddings" },
      { id: "pgvec", label: "PostgreSQL + pgvector", sublabel: "Vector Similarity Search" },
      { id: "graph", label: "LangGraph Agent", sublabel: "Retrieve -> Reason -> Answer" },
    ],
    architectureSummary:
      "Documents flow through a chunking and embedding pipeline into PostgreSQL/pgvector, while user queries invoke a LangGraph workflow exposed via FastAPI and a Streamlit interface.",
    features: [
      "Agentic AI workflow orchestration with LangGraph",
      "Automated document ingestion and text chunking",
      "Dense embedding generation and vector similarity search via pgvector",
      "Retrieval-Augmented Generation (RAG) for context-aware Q&A",
      "Modular FastAPI backend architecture designed for extensibility",
    ],
    contributions: [
      "Designed the modular backend separation between ingestion, retrieval, and LangGraph orchestration.",
      "Implemented PostgreSQL + pgvector storage for persistent semantic search.",
      "Built FastAPI service endpoints and connected an interactive Streamlit interface for testing RAG flows.",
    ],
    githubUrl: null,
    githubPlaceholderNote: "Repository link placeholder — verify & update URL when published.",
    liveUrl: null,
    screenshots: [
      {
        title: "Document Ingestion & Chunking Flow",
        caption: "Modular pipeline parsing documents into embeddings stored in pgvector (screenshot placeholder).",
      },
      {
        title: "Agentic Q&A Interface",
        caption: "Context-aware question answering grounded in retrieved document chunks (screenshot placeholder).",
      },
    ],
  },
  {
    slug: "reviewiq",
    title: "ReviewIQ",
    shortTag: "NLP Review Intelligence",
    category: "Data Science / NLP / Review Intelligence",
    status: "Completed",
    summary:
      "An AI-powered review intelligence platform that analyzes 22,637 customer reviews to extract sentiment, identify product aspect patterns, score review quality, and surface actionable insights.",
    problemStatement:
      "E-commerce teams receive thousands of unstructured customer reviews, making it hard to separate low-value or duplicate feedback from genuine insights about product fit, fabric, comfort, and durability.",
    solution:
      "Built an end-to-end NLP pipeline combining text preprocessing, TF-IDF vectorization, Logistic Regression sentiment classification (81.89% accuracy), aspect-level tagging, heuristic quality scoring, and an interactive Streamlit + Plotly analytics dashboard.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "NLP",
      "Streamlit",
      "Plotly",
    ],
    architectureNodes: [
      { id: "raw", label: "22,637 Reviews Dataset", sublabel: "Raw Customer Text" },
      { id: "prep", label: "NLP Preprocessing", sublabel: "Cleaning & TF-IDF" },
      { id: "clf", label: "Logistic Regression", sublabel: "81.89% Accuracy" },
      { id: "aspect", label: "Aspect & Quality Engine", sublabel: "Fit, Comfort, Similarity" },
      { id: "dash", label: "Streamlit + Plotly", sublabel: "Interactive Analytics" },
    ],
    architectureSummary:
      "Raw review text is cleaned and vectorized with TF-IDF for sentiment classification, enriched with aspect extraction and duplicate/quality heuristics, and visualized in Streamlit with Plotly.",
    features: [
      "Trained TF-IDF + Logistic Regression sentiment classifier achieving 81.89% accuracy",
      "Aspect-based analysis covering fit, design, fabric, comfort, and durability",
      "Heuristic review quality scoring to highlight informative feedback",
      "Similar and duplicate review detection across 22,637 records",
      "Interactive Streamlit and Plotly dashboard for trend exploration",
    ],
    contributions: [
      "Executed exploratory data analysis and NLP preprocessing across 22,637 customer reviews.",
      "Trained, tuned, and evaluated the Scikit-learn TF-IDF + Logistic Regression sentiment model.",
      "Engineered heuristic review quality scoring, aspect extraction, and duplicate review detection.",
      "Built the interactive Streamlit dashboard with Plotly charts for business exploration.",
    ],
    githubUrl: null,
    githubPlaceholderNote: "GitHub repository link placeholder — add verified repo URL.",
    liveUrl: null,
    screenshots: [
      {
        title: "Sentiment & Aspect Distribution Dashboard",
        caption: "Interactive Plotly breakdown across product fit, design, fabric, comfort, and durability (screenshot placeholder).",
      },
      {
        title: "Review Quality & Similarity Explorer",
        caption: "Filtering high-signal reviews and detecting duplicate text entries (screenshot placeholder).",
      },
    ],
  },
  {
    slug: "cloudimage",
    title: "CloudImage",
    shortTag: "Deployed FastAPI Cloud Service",
    category: "Python Backend / Image Processing",
    status: "Live",
    summary:
      "A deployed full-stack cloud image processing service with a FastAPI backend, Argon2 + JWT authentication, PostgreSQL persistence, Pillow transformations, and Backblaze B2 object storage.",
    problemStatement:
      "Web applications handling user-uploaded images require secure authentication, strict file/dimension validation, efficient image transformations, and durable cloud object storage rather than ephemeral server disk.",
    solution:
      "Engineered a containerized FastAPI REST API integrated with PostgreSQL (SQLAlchemy), Argon2 password hashing, JWT authentication, Pillow processing workflows, and Boto3-powered Backblaze B2 cloud storage, paired with a React frontend on Vercel and API hosting on Render.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "JWT Authentication",
      "Argon2",
      "Backblaze B2",
      "Vercel",
      "Render",
    ],
    architectureNodes: [
      { id: "react", label: "React Frontend", sublabel: "Deployed on Vercel" },
      { id: "fastapi", label: "FastAPI REST API", sublabel: "JWT + Argon2 Auth (Render)" },
      { id: "pillow", label: "Pillow Processor", sublabel: "Validation & Transforms" },
      { id: "pg", label: "PostgreSQL", sublabel: "SQLAlchemy Metadata" },
      { id: "b2", label: "Backblaze B2", sublabel: "S3-Compatible via Boto3" },
    ],
    architectureSummary:
      "Authenticated React requests hit FastAPI on Render, where JWT tokens are verified, metadata is persisted in PostgreSQL, images are validated/transformed with Pillow, and binaries are stored in Backblaze B2 via Boto3.",
    features: [
      "Secure user registration and login using Argon2 hashing and JWT tokens",
      "Image upload, transformation, preview, and download workflows via Pillow",
      "Strict file validation, format handling, and image size/dimension checks",
      "S3-compatible cloud storage integration with Backblaze B2 using Boto3",
      "Docker Compose containerization and automated GitHub Actions CI pipeline",
    ],
    contributions: [
      "Architected and built the FastAPI backend, SQLAlchemy models, and REST endpoints.",
      "Implemented Argon2 + JWT authentication and PostgreSQL persistence.",
      "Integrated Backblaze B2 object storage via Boto3 and built Pillow validation/transformation pipelines.",
      "Containerized backend services with Docker Compose, configured GitHub Actions CI, and deployed to Render & Vercel.",
    ],
    githubUrl: null,
    githubPlaceholderNote: "GitHub repository link placeholder — add verified repo URL.",
    liveUrl: "https://cloud-image-processor-nine.vercel.app/login",
    apiUrl: "https://cloudimage-api-latest.onrender.com",
    screenshots: [
      {
        title: "Authentication & Cloud Upload Workspace",
        caption: "Live React login and workspace connected to FastAPI on Render (screenshot placeholder).",
      },
      {
        title: "Image Transformation & B2 Storage Flow",
        caption: "Server-side Pillow processing and Backblaze B2 cloud persistence (screenshot placeholder).",
      },
    ],
  },
  {
    slug: "phishing-detection",
    title: "Phishing Detection System",
    shortTag: "MLOps Classification Pipeline",
    category: "Machine Learning / MLOps",
    status: "Completed",
    summary:
      "A machine learning-based phishing detection system designed to classify potentially malicious URLs with structured data validation, reproducible training pipelines, MLflow tracking, and CI/CD automation.",
    problemStatement:
      "Phishing attacks rely on deceptive URLs that evolve rapidly; ad-hoc notebook models lack data schema validation, experiment reproducibility, and automated deployment pipelines.",
    solution:
      "Developed an end-to-end MLOps pipeline with automated data validation, Scikit-learn model training and evaluation, MLflow experiment tracking, a Flask prediction API, Docker containerization, and GitHub Actions automation.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask",
      "Docker",
      "GitHub Actions",
      "MLflow",
    ],
    architectureNodes: [
      { id: "data", label: "URL Dataset", sublabel: "Feature Extraction" },
      { id: "val", label: "Data Validation", sublabel: "Schema & Drift Checks" },
      { id: "train", label: "Training Pipeline", sublabel: "Scikit-learn + MLflow" },
      { id: "flask", label: "Flask Prediction API", sublabel: "Real-Time Inference" },
      { id: "ci", label: "Docker + GH Actions", sublabel: "Automated Packaging" },
    ],
    architectureSummary:
      "URL features pass through validation and training stages tracked in MLflow, producing a serialized classifier served by Flask inside a Docker container automated via GitHub Actions.",
    features: [
      "Structured data ingestion and validation before training",
      "Reproducible Scikit-learn training and prediction pipelines",
      "Experiment tracking and model metric logging with MLflow",
      "Flask REST endpoint for URL classification inference",
      "Docker containerization and GitHub Actions CI/CD workflow",
    ],
    contributions: [
      "Built modular data validation, transformation, and Scikit-learn training pipelines.",
      "Integrated MLflow to track parameters, classification metrics, and model artifacts.",
      "Exposed inference through a Flask backend and packaged the application using Docker and GitHub Actions.",
    ],
    githubUrl: null,
    githubPlaceholderNote: "GitHub repository link placeholder — add verified repo URL.",
    liveUrl: null,
    screenshots: [
      {
        title: "MLflow Experiment Comparison",
        caption: "Model evaluation metrics and run tracking across training iterations (screenshot placeholder).",
      },
      {
        title: "Flask URL Prediction Interface",
        caption: "Real-time phishing risk classification response view (screenshot placeholder).",
      },
    ],
  },
  {
    slug: "credit-risk-loan-decisioning",
    title: "Credit Risk & Loan Decisioning",
    shortTag: "Financial ML Risk Scoring",
    category: "Machine Learning / Financial Analytics",
    status: "Completed",
    summary:
      "A machine learning project focused on credit risk prediction and loan decisioning using large-scale financial datasets, engineered risk features, and gradient-boosted classification.",
    problemStatement:
      "Financial lending requires accurate default-risk assessment across noisy, imbalanced, high-volume borrower records where false negatives carry direct financial loss.",
    solution:
      "Processed large-scale financial tabular data using Pandas and NumPy, engineered domain-informed borrower risk ratios, and trained/evaluated Scikit-learn and XGBoost classifiers for reliable credit risk scoring.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Machine Learning",
    ],
    architectureNodes: [
      { id: "fin", label: "Financial Dataset", sublabel: "Large-Scale Tabular Data" },
      { id: "fe", label: "Feature Engineering", sublabel: "Pandas & NumPy Ratios" },
      { id: "xgb", label: "XGBoost & Scikit-learn", sublabel: "Risk Classification" },
      { id: "eval", label: "Model Evaluation", sublabel: "ROC-AUC & Precision-Recall" },
      { id: "dec", label: "Loan Decisioning", sublabel: "Risk Tier Scoring" },
    ],
    architectureSummary:
      "Large financial tables are cleaned and transformed into borrower risk features, trained with XGBoost and Scikit-learn baselines, and evaluated for risk-calibrated loan decisioning.",
    features: [
      "Large-scale financial dataset cleaning and missing-value imputation",
      "Domain-driven feature engineering with Pandas and NumPy",
      "Gradient-boosted risk modeling using XGBoost and Scikit-learn",
      "Rigorous classification evaluation for imbalanced credit defaults",
      "Structured risk scoring to support loan approval decisions",
    ],
    contributions: [
      "Performed large-scale financial EDA, outlier handling, and feature engineering.",
      "Trained and benchmarked Scikit-learn baselines against XGBoost classifiers.",
      "Evaluated classification performance with risk-focused metrics to support decision thresholds.",
    ],
    githubUrl: null,
    githubPlaceholderNote: "GitHub repository link placeholder — add verified repo URL.",
    liveUrl: null,
    screenshots: [
      {
        title: "Feature Importance & Risk Drivers",
        caption: "XGBoost feature importance ranking financial indicators (screenshot placeholder).",
      },
      {
        title: "Model Evaluation & Threshold Analysis",
        caption: "Classification curves and default risk tier segmentation (screenshot placeholder).",
      },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: "2023 – Present",
    title: "B.Tech CSE (Data Science)",
    type: "Academic",
    organization: "KCC Institute of Technology and Management (AKTU)",
    description:
      "Building core foundations in C, C++, Python, Data Structures & Algorithms, SQL, statistical analysis, and machine learning (CGPA: 7.43/10).",
    tags: ["Python", "C / C++", "SQL", "Machine Learning"],
  },
  {
    period: "2025 – 2026",
    title: "End-to-End ML, NLP & MLOps Systems",
    type: "Project Build",
    organization: "Independent Engineering Projects",
    description:
      "Built ReviewIQ (22,637-review NLP intelligence platform with 81.89% sentiment accuracy), Phishing Detection System (Scikit-learn, MLflow, Flask, Docker, GitHub Actions), and Credit Risk & Loan Decisioning (XGBoost).",
    tags: ["Scikit-learn", "XGBoost", "MLflow", "Streamlit"],
  },
  {
    period: "2025 – 2026",
    title: "Production Python Backends & Cloud Deployment",
    type: "Project Build",
    organization: "CloudImage Platform",
    description:
      "Architected and deployed a full-stack FastAPI + PostgreSQL + Backblaze B2 image processing service using Argon2, JWT, Pillow, Docker Compose, GitHub Actions CI, Render, and Vercel.",
    tags: ["FastAPI", "PostgreSQL", "Docker", "Backblaze B2"],
  },
  {
    period: "Present Focus",
    title: "Agentic AI, RAG & LLM Systems",
    type: "Project Build",
    organization: "AgentX & AI Recruiter Assistant",
    description:
      "Developing AgentX and this portfolio's pgvector + LangGraph RAG architecture to build grounded, inspectable, production-grade AI applications.",
    tags: ["LangGraph", "RAG", "pgvector", "LLMs"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "5-Day AI Agents Intensive Course with Google",
    issuer: "Kaggle",
    date: "Dec 2025",
    certificateUrl:
      "https://www.kaggle.com/certification/badges/vidyanshukushawaha/105",
  },
  {
    title: "Summer Analytics 2025",
    issuer: "Consulting & Analytics Club, IIT Guwahati",
    date: "Apr 2025",
    certificateUrl:
      "https://certificate.givemycertificate.com/c/629a3554-ca89-4829-b2c4-a2c3e59360c3",
  },
  {
    title: "Tata - GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Jun 2026",
    certificateUrl:
      "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_69a7f1312d955c8bb6f7fe01_1780488570340_completion_certificate.pdf",
  },
  {
    title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    issuer: "Udemy",
    date: "Mar 2026",
    certificateUrl:
      "https://www.udemy.com/certificate/UC-b23daf8b-49ae-4d32-b18a-f264443c3826/",
  },
  {
    title: "Introduction to Data Science Job Simulation",
    issuer: "Commonwealth Bank - Forage",
    date: "Mar 2026",
    certificateUrl:
      "https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/smwfytX3mcLboA9bf_2sNmYuurxgpFYawco_69a7f1312d955c8bb6f7fe01_1772643020012_completion_certificate.pdf",
  },
];

export const SUGGESTED_RECRUITER_QUESTIONS: string[] = [
  "Tell me about Vidyanshu.",
  "What programming languages does he know?",
  "Explain his AgentX project.",
  "Does he have experience with RAG?",
  "What backend technologies has he used?",
  "Explain his CloudImage project architecture.",
  "What makes him suitable for an AI Engineer internship?",
  "What projects demonstrate his machine learning skills?",
];
