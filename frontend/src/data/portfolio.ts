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
  phone: "+918948279632",
  phoneDisplay: "+91 89482 79632",
  whatsappUrl: "https://wa.me/918948279632",
  githubProfile: "https://github.com/vidyanshu01",
  linkedinProfile: "https://www.linkedin.com/in/vidyanshu-kushawaha-551a6a2a7",
  heroIntro:
    "I build intelligent applications using AI, Machine Learning, LLMs, Agentic Systems, and scalable Python backends. I enjoy transforming complex problems into practical software solutions.",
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
      "NLP",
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
    title: "Infrastructure & Tools",
    description:
      "Vector storage, containerization, experiment tracking, CI automation, and interactive interfaces.",
    iconName: "wrench",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "MLflow",
      "pgvector",
      "Streamlit",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "agentx",
    title: "AgentX",
    shortTag: "Flagship Agentic RAG Framework",
    category: "Agentic AI / RAG / LLM Applications",
    status: "In Development",
    isFlagship: true,
    summary:
      "An enterprise-oriented Agentic AI framework designed for document understanding, retrieval, and context-aware question answering.",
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
      {
        id: "ui",
        label: "Streamlit UI",
        sublabel: "Document & Query Client",
        detail: "Provides an interactive interface for uploading documents, inspecting retrieved chunks, and testing multi-turn Q&A.",
      },
      {
        id: "api",
        label: "FastAPI Service",
        sublabel: "Modular REST Endpoints",
        detail: "Exposes typed Pydantic endpoints for document ingestion, session management, and agent invocation.",
      },
      {
        id: "ingest",
        label: "Ingestion Pipeline",
        sublabel: "Chunking & Embeddings",
        detail: "Extracts document text, splits it into overlapping chunks, and generates dense vector embeddings.",
      },
      {
        id: "pgvec",
        label: "PostgreSQL + pgvector",
        sublabel: "Vector Similarity Search",
        detail: "Persists document metadata alongside vector embeddings for cosine similarity retrieval in a single database.",
      },
      {
        id: "graph",
        label: "LangGraph Agent",
        sublabel: "Retrieve -> Reason -> Answer",
        detail: "Executes stateful retrieval, context checks, and grounded LLM synthesis with explicit fallback control.",
      },
    ],
    architectureSummary:
      "Documents flow through a chunking and embedding pipeline into PostgreSQL/pgvector, while user queries invoke a LangGraph workflow exposed via FastAPI and a Streamlit interface.",
    workflowSteps: [
      "Upload or load enterprise documents via the FastAPI ingestion route.",
      "Normalize and split document text into semantically coherent chunks with overlap.",
      "Generate dense vector embeddings and persist chunks + metadata in PostgreSQL with pgvector.",
      "Embed incoming user queries and execute top-k vector similarity search.",
      "Route retrieved context through a LangGraph state graph to synthesize grounded answers.",
    ],
    backendImplementation:
      "Built with modular FastAPI routers and service layers separating document ingestion, embedding generation, pgvector retrieval, and LangGraph orchestration behind Pydantic schemas.",
    databaseDesign:
      "PostgreSQL relational tables store document metadata and chat history alongside a pgvector embedding column indexed for fast cosine similarity search.",
    apiDetails: [
      "POST /ingest — Upload and index documents into pgvector chunks",
      "POST /query — Invoke the LangGraph RAG workflow for context-aware Q&A",
      "GET /health — Service and PostgreSQL/pgvector readiness probe",
    ],
    features: [
      "Document ingestion and automated text chunking",
      "Dense embedding generation and pgvector similarity search",
      "Retrieval-Augmented Generation (RAG) architecture",
      "Stateful LangGraph workflow and LLM integration",
      "Modular FastAPI backend with API-based interaction",
    ],
    contributions: [
      "Designed the modular backend separation between ingestion, retrieval, and LangGraph orchestration.",
      "Implemented PostgreSQL + pgvector storage for persistent semantic search.",
      "Built FastAPI service endpoints and connected an interactive Streamlit interface for testing RAG flows.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Unstructured documents lose context across arbitrary fixed-size splits.",
        solution: "Implemented section-aware chunking with controlled overlap so surrounding context stays intact during retrieval.",
      },
      {
        challenge: "LLMs tend to guess when retrieved chunks do not contain the requested fact.",
        solution: "Added explicit similarity filtering and state-graph gating in LangGraph to enforce grounded responses.",
      },
    ],
    githubUrl: null,
    githubPlaceholderNote: "In Development — Repository not yet published publicly.",
    liveUrl: null,
    screenshots: [
      {
        title: "Document Ingestion & Chunking Flow",
        caption: "Modular pipeline parsing documents into embeddings stored in pgvector.",
      },
      {
        title: "Agentic Q&A Interface",
        caption: "Context-aware question answering grounded in retrieved document chunks.",
      },
    ],
  },
  {
    slug: "reviewiq",
    title: "ReviewIQ",
    shortTag: "NLP Review Intelligence",
    category: "Data Science / NLP",
    status: "Live",
    summary:
      "An AI-powered review intelligence platform that analyzes 22,637 customer reviews to extract sentiment, identify product aspect patterns, score review quality, and generate actionable insights.",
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
      {
        id: "raw",
        label: "22,637 Reviews Dataset",
        sublabel: "Raw Customer Text",
        detail: "Ingests e-commerce product reviews along with rating, category, and metadata columns.",
      },
      {
        id: "prep",
        label: "NLP Preprocessing",
        sublabel: "Cleaning & TF-IDF",
        detail: "Normalizes text, removes noise, and converts reviews into TF-IDF feature matrices.",
      },
      {
        id: "clf",
        label: "Logistic Regression",
        sublabel: "81.89% Accuracy",
        detail: "Classifies customer review sentiment reliably using a trained Scikit-learn pipeline.",
      },
      {
        id: "aspect",
        label: "Aspect & Quality Engine",
        sublabel: "Fit, Comfort, Similarity",
        detail: "Scores review helpfulness, flags near-duplicate reviews, and extracts product aspect trends.",
      },
      {
        id: "dash",
        label: "Streamlit + Plotly",
        sublabel: "Interactive Analytics",
        detail: "Renders interactive charts and filters for exploring customer sentiment and product feedback.",
      },
    ],
    architectureSummary:
      "Raw review text is cleaned and vectorized with TF-IDF for sentiment classification, enriched with aspect extraction and duplicate/quality heuristics, and visualized in Streamlit with Plotly.",
    workflowSteps: [
      "Load and clean 22,637 raw customer reviews (handling nulls, normalization, and tokenization).",
      "Transform review text with TF-IDF vectorization and classify sentiment using Logistic Regression (81.89% accuracy).",
      "Extract product aspect mentions covering fit, design, fabric, comfort, and durability.",
      "Compute heuristic review quality scores and detect similar or duplicate reviews.",
      "Serve interactive filters, sentiment charts, and aspect breakdowns in Streamlit + Plotly.",
    ],
    backendImplementation:
      "Modular Python `src/` preprocessing, feature extraction, and serialized Scikit-learn model pipeline consumed directly by the Streamlit `app.py` runtime.",
    databaseDesign:
      "File-backed structured dataset and precomputed model artifacts (`models/` and `data/`) optimized for fast analytical slicing in Pandas/NumPy.",
    apiDetails: [
      "Interactive Streamlit analytical application (`app.py`) with real-time sentiment inference",
      "Modular `src/` Python pipeline for reproducible preprocessing, training, and scoring",
    ],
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
      "Built and deployed the interactive Streamlit dashboard with Plotly charts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Short or generic reviews provide very little actionable product signal compared to detailed feedback.",
        solution: "Designed heuristic review quality scoring alongside TF-IDF similarity checks to surface high-value reviews and flag duplicates.",
      },
      {
        challenge: "Overall star ratings hide specific product issues like fabric shrinkage or sizing.",
        solution: "Implemented aspect-based analysis across fit, design, fabric, comfort, and durability to isolate actionable insights.",
      },
    ],
    githubUrl: "https://github.com/vidyanshu01/ReviewIQ",
    liveUrl: "https://reviewiq-eyb6happbrhw4eoyzzngdtq.streamlit.app/",
    screenshots: [
      {
        title: "Sentiment & Aspect Distribution Dashboard",
        caption: "Interactive Plotly breakdown across product fit, design, fabric, comfort, and durability.",
      },
      {
        title: "Review Quality & Similarity Explorer",
        caption: "Filtering high-signal reviews and detecting duplicate text entries.",
      },
    ],
  },
  {
    slug: "cloudimage",
    title: "CloudImage",
    shortTag: "Deployed FastAPI Cloud Service",
    category: "Python Backend / Cloud Application",
    status: "Live",
    summary:
      "A deployed full-stack cloud image processing service built using FastAPI with Argon2 + JWT authentication, PostgreSQL persistence, Pillow transformations, and Backblaze B2 object storage.",
    problemStatement:
      "Web applications handling user-uploaded images require secure authentication, strict file/dimension validation, efficient image transformations, and durable cloud object storage rather than ephemeral server disk.",
    solution:
      "Engineered a containerized FastAPI REST API integrated with PostgreSQL (SQLAlchemy), Argon2 password hashing, JWT authentication, Pillow processing workflows, and Boto3-powered Backblaze B2 cloud storage, paired with a React frontend on Vercel and API hosting on Render.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "JWT",
      "Argon2",
      "Backblaze B2",
      "Vercel",
      "Render",
    ],
    architectureNodes: [
      {
        id: "react",
        label: "React Frontend",
        sublabel: "Deployed on Vercel",
        detail: "Handles user authentication, image upload forms, transformation controls, previews, and downloads.",
      },
      {
        id: "fastapi",
        label: "FastAPI REST API",
        sublabel: "JWT + Argon2 Auth (Render)",
        detail: "Validates JWT tokens, enforces upload size/format constraints, and coordinates image processing jobs.",
      },
      {
        id: "pillow",
        label: "Pillow Processor",
        sublabel: "Validation & Transforms",
        detail: "Performs safe image decoding, dimension checks, resizing, cropping, format conversion, and filtering.",
      },
      {
        id: "pg",
        label: "PostgreSQL",
        sublabel: "SQLAlchemy Metadata",
        detail: "Stores user accounts, hashed Argon2 credentials, and object keys/metadata for processed images.",
      },
      {
        id: "b2",
        label: "Backblaze B2",
        sublabel: "S3-Compatible via Boto3",
        detail: "Persists original and transformed image binaries durably in cloud object storage.",
      },
    ],
    architectureSummary:
      "Authenticated React requests hit FastAPI on Render, where JWT tokens are verified, metadata is persisted in PostgreSQL, images are validated/transformed with Pillow, and binaries are stored in Backblaze B2 via Boto3.",
    workflowSteps: [
      "User registers or logs in via React UI; FastAPI verifies Argon2 password hash and issues a signed JWT.",
      "Authenticated user uploads an image; FastAPI validates MIME type, file size, and Pillow image dimensions.",
      "Pillow executes requested image transformations cleanly in memory.",
      "Transformed binary is uploaded to Backblaze B2 via S3-compatible Boto3 client.",
      "PostgreSQL stores image metadata and object references for instant preview and download.",
    ],
    backendImplementation:
      "Structured FastAPI backend with SQLAlchemy ORM, Alembic migrations, Argon2 password hashing, JWT auth dependencies, Pillow processing services, Docker Compose setup, and GitHub Actions CI.",
    databaseDesign:
      "PostgreSQL relational schema managing `users` (Argon2 hashes) and `images` metadata linked by foreign key and B2 object keys.",
    apiDetails: [
      "POST /auth/register & /auth/login — User signup and JWT issuance",
      "POST /images/upload & transform endpoints — Authenticated Pillow processing + B2 upload",
      "GET /images & download endpoints — User-scoped metadata listing and image retrieval",
    ],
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
    challengesAndSolutions: [
      {
        challenge: "Containerized hosts like Render have ephemeral local filesystems that wipe uploads on restart.",
        solution: "Integrated Backblaze B2 S3-compatible object storage via Boto3 so all originals and transforms persist reliably.",
      },
      {
        challenge: "Malicious or oversized uploads can exhaust server memory during image decoding.",
        solution: "Enforced strict file validation, MIME verification, and dimension/size limits before Pillow transformations.",
      },
    ],
    githubUrl: "https://github.com/vidyanshu01/cloud-image-processor",
    liveUrl: "https://cloud-image-processor-nine.vercel.app/login",
    apiUrl: "https://cloudimage-api-latest.onrender.com",
    screenshots: [
      {
        title: "Authentication & Cloud Upload Workspace",
        caption: "Live React login and workspace connected to FastAPI on Render.",
      },
      {
        title: "Image Transformation & B2 Storage Flow",
        caption: "Server-side Pillow processing and Backblaze B2 cloud persistence.",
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
      "A machine learning-based system designed to detect potentially malicious URLs with structured data validation, reproducible training pipelines, MLflow tracking, and CI/CD automation.",
    problemStatement:
      "Phishing attacks rely on deceptive URLs that evolve rapidly; ad-hoc notebook models lack data schema validation, experiment reproducibility, and automated deployment pipelines.",
    solution:
      "Developed an end-to-end MLOps pipeline with automated data validation, Scikit-learn model training and evaluation, MLflow experiment tracking, a Flask inference interface, Docker containerization, and GitHub Actions automation.",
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
      {
        id: "data",
        label: "URL Dataset",
        sublabel: "Feature Extraction",
        detail: "Extracts structured URL and domain security features into validated tabular datasets.",
      },
      {
        id: "val",
        label: "Data Validation",
        sublabel: "Schema & Drift Checks",
        detail: "Verifies column schemas, data types, and distribution drift against baseline expectations.",
      },
      {
        id: "train",
        label: "Training Pipeline",
        sublabel: "Scikit-learn + MLflow",
        detail: "Trains and benchmarks classifiers while logging metrics, parameters, and models to MLflow.",
      },
      {
        id: "flask",
        label: "Flask Interface",
        sublabel: "Prediction Pipeline",
        detail: "Loads the validated model artifact to serve real-time batch and single-URL predictions.",
      },
      {
        id: "ci",
        label: "Docker + GH Actions",
        sublabel: "Automated Packaging",
        detail: "Packages the inference service reproducibly and automates testing/build checks via GitHub Actions.",
      },
    ],
    architectureSummary:
      "URL features pass through validation and training stages tracked in MLflow, producing a serialized classifier served by Flask inside a Docker container automated via GitHub Actions.",
    workflowSteps: [
      "Ingest raw network/URL datasets and enforce schema validation rules (`data_schema/`).",
      "Execute preprocessing transformations and train Scikit-learn classification models.",
      "Log hyperparameters, evaluation metrics, and artifacts in MLflow.",
      "Export final validated model artifacts (`final_model/`) for serving.",
      "Serve predictions via the Flask app containerized with Docker and GitHub Actions.",
    ],
    backendImplementation:
      "Modular Python package (`networksecurity/`) separating data ingestion, schema validation, transformation, model trainer, and Flask serving (`app.py`).",
    databaseDesign:
      "Schema-validated CSV/artifact pipelines (`Network_Data/`, `valid_data/`, `final_model/`) with structured experiment tracking in MLflow.",
    apiDetails: [
      "GET /train — Triggers modular training pipeline execution",
      "POST /predict — Accepts input features/files and outputs malicious vs legitimate predictions",
    ],
    features: [
      "Structured data ingestion and validation before training",
      "Reproducible Scikit-learn training and prediction pipelines",
      "Experiment tracking and model evaluation with MLflow",
      "Flask web interface and inference pipeline",
      "Docker containerization and GitHub Actions CI/CD workflow",
    ],
    contributions: [
      "Built modular data validation, transformation, and Scikit-learn training pipelines.",
      "Integrated MLflow to track parameters, classification metrics, and model artifacts.",
      "Exposed inference through a Flask backend and packaged the application using Docker and GitHub Actions.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Silent schema changes or missing features can degrade production inference without errors.",
        solution: "Added an explicit data validation stage checking feature schemas and drift before model training or scoring.",
      },
      {
        challenge: "Comparing multiple training iterations manually makes model selection error-prone.",
        solution: "Integrated MLflow to log parameters, precision/recall metrics, and reproducible model binaries automatically.",
      },
    ],
    githubUrl: "https://github.com/vidyanshu01/networksecurity",
    liveUrl: null,
    screenshots: [
      {
        title: "MLflow Experiment Comparison",
        caption: "Model evaluation metrics and run tracking across training iterations.",
      },
      {
        title: "Flask URL Prediction Interface",
        caption: "Real-time phishing risk classification response view.",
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
      "A machine learning project focused on credit risk prediction and loan decisioning using large-scale financial datasets, engineered risk features, and XGBoost classification.",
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
      {
        id: "fin",
        label: "Financial Dataset",
        sublabel: "Large-Scale Tabular Data",
        detail: "Loads high-volume borrower credit histories, income attributes, and repayment records.",
      },
      {
        id: "fe",
        label: "Feature Engineering",
        sublabel: "Pandas & NumPy Ratios",
        detail: "Constructs debt-to-income, utilization, and delinquency indicators while handling missing values.",
      },
      {
        id: "xgb",
        label: "XGBoost & Scikit-learn",
        sublabel: "Risk Classification",
        detail: "Trains gradient-boosted decision trees alongside interpretable baseline classifiers.",
      },
      {
        id: "eval",
        label: "Model Evaluation",
        sublabel: "ROC-AUC & Precision-Recall",
        detail: "Evaluates imbalanced default prediction carefully to calibrate risk thresholds.",
      },
      {
        id: "dec",
        label: "Loan Decisioning",
        sublabel: "Risk Tier Scoring",
        detail: "Translates predicted default probabilities into structured loan approval risk tiers.",
      },
    ],
    architectureSummary:
      "Large financial tables are cleaned and transformed into borrower risk features, trained with XGBoost and Scikit-learn baselines, and evaluated for risk-calibrated loan decisioning.",
    workflowSteps: [
      "Ingest large-scale financial datasets and profile missing values, outliers, and class imbalance.",
      "Engineer domain-specific financial risk ratios using Pandas and NumPy.",
      "Train Scikit-learn baseline models and gradient-boosted XGBoost classifiers.",
      "Evaluate classification performance using ROC-AUC, precision-recall, and confusion matrices.",
      "Map calibrated default probabilities to interpretable credit risk decision thresholds.",
    ],
    backendImplementation:
      "Modular Python ML pipeline (`ml/`, `scripts/`, `configs/`, `app/`) containerized with Docker and accompanied by unit tests (`tests/`) and a risk dashboard (`dashboard/`).",
    databaseDesign:
      "Structured financial feature pipelines and configuration-driven preprocessing (`configs/`, `database/`) ensuring consistent train/inference transformations.",
    apiDetails: [
      "Config-driven scoring pipeline (`ml/` + `app/`) for risk probability inference",
      "Automated verification tests (`tests/`) validating feature and model expectations",
    ],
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
    challengesAndSolutions: [
      {
        challenge: "Loan default datasets are heavily class-imbalanced, making raw accuracy misleading.",
        solution: "Evaluated models with ROC-AUC, precision-recall, and threshold tuning rather than accuracy alone.",
      },
      {
        challenge: "Raw financial tables contain skewed distributions and missing borrower fields.",
        solution: "Engineered domain-normalized financial ratios and consistent imputation pipelines with Pandas and NumPy.",
      },
    ],
    githubUrl: "https://github.com/vidyanshu01/Credit-Risk",
    liveUrl: null,
    screenshots: [
      {
        title: "Feature Importance & Risk Drivers",
        caption: "XGBoost feature importance ranking financial indicators.",
      },
      {
        title: "Model Evaluation & Threshold Analysis",
        caption: "Classification curves and default risk tier segmentation.",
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
    organization: "AgentX & Vidyanshu AI Portfolio Assistant",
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
  "Who is Vidyanshu Kushawaha?",
  "Explain his AgentX project.",
  "What technologies does he know?",
  "Does he have experience with RAG?",
  "Explain his CloudImage architecture.",
  "Which projects demonstrate Machine Learning?",
  "What makes him suitable for an AI Engineer internship?",
  "What is his educational background?",
];
