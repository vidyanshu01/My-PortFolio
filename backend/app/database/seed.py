"""Idempotent seed data for Vidyanshu Kushawaha's verified portfolio projects."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import Project

SEED_PROJECTS: list[dict] = [
    {
        "slug": "agentx",
        "title": "AgentX",
        "short_tag": "Agentic RAG Framework",
        "category": "Agentic AI / RAG / LLM Applications",
        "status": "In Development",
        "summary": (
            "An enterprise-oriented Agentic AI framework designed to build intelligent "
            "systems capable of document understanding, retrieval, and context-aware "
            "question answering."
        ),
        "problem_statement": (
            "Standard LLM chat interfaces struggle with private enterprise documents—"
            "producing hallucinated answers, missing citations, and lacking structured "
            "orchestration between retrieval and reasoning steps."
        ),
        "solution": (
            "AgentX separates document ingestion, vector indexing, and stateful agent "
            "execution into a modular FastAPI + LangGraph architecture backed by "
            "PostgreSQL and pgvector."
        ),
        "architecture_summary": (
            "Documents flow through chunking and embedding pipelines into PostgreSQL/pgvector, "
            "while user queries invoke a LangGraph workflow exposed via FastAPI and Streamlit."
        ),
        "architecture_nodes": [
            {"id": "ui", "label": "Streamlit UI", "sublabel": "Document & Query Client"},
            {"id": "api", "label": "FastAPI Service", "sublabel": "Modular REST Endpoints"},
            {"id": "ingest", "label": "Ingestion Pipeline", "sublabel": "Chunking & Embeddings"},
            {"id": "pgvec", "label": "PostgreSQL + pgvector", "sublabel": "Vector Similarity Search"},
            {"id": "graph", "label": "LangGraph Agent", "sublabel": "Retrieve -> Reason -> Answer"},
        ],
        "technologies": ["Python", "FastAPI", "PostgreSQL", "pgvector", "LangGraph", "LLMs", "Streamlit"],
        "features": [
            "Agentic AI workflow orchestration with LangGraph",
            "Automated document ingestion and text chunking",
            "Dense embedding generation and vector similarity search via pgvector",
            "Retrieval-Augmented Generation (RAG) for context-aware Q&A",
            "Modular FastAPI backend architecture designed for extensibility",
        ],
        "contributions": [
            "Designed the modular backend separation between ingestion, retrieval, and LangGraph orchestration.",
            "Implemented PostgreSQL + pgvector storage for persistent semantic search.",
            "Built FastAPI service endpoints and connected an interactive Streamlit interface.",
        ],
        "github_url": None,
        "live_url": None,
        "api_url": None,
        "screenshots": [
            {
                "title": "Document Ingestion & Chunking Flow",
                "caption": "Modular pipeline parsing documents into embeddings stored in pgvector.",
            },
            {
                "title": "Agentic Q&A Interface",
                "caption": "Context-aware question answering grounded in retrieved document chunks.",
            },
        ],
        "display_order": 1,
    },
    {
        "slug": "reviewiq",
        "title": "ReviewIQ",
        "short_tag": "NLP Review Intelligence",
        "category": "Data Science / NLP / Review Intelligence",
        "status": "Live",
        "summary": (
            "An AI-powered review intelligence platform that analyzes 22,637 customer reviews "
            "to extract sentiment, identify product aspect patterns, score review quality, and "
            "surface actionable insights."
        ),
        "problem_statement": (
            "E-commerce teams receive thousands of unstructured customer reviews, making it "
            "hard to separate low-value or duplicate feedback from genuine insights about "
            "product fit, fabric, comfort, and durability."
        ),
        "solution": (
            "Built an end-to-end NLP pipeline combining text preprocessing, TF-IDF vectorization, "
            "Logistic Regression sentiment classification (81.89% accuracy), aspect-level tagging, "
            "heuristic quality scoring, and an interactive Streamlit + Plotly analytics dashboard."
        ),
        "architecture_summary": (
            "Raw review text is cleaned and vectorized with TF-IDF for sentiment classification, "
            "enriched with aspect extraction and duplicate/quality heuristics, and visualized in Streamlit with Plotly."
        ),
        "architecture_nodes": [
            {"id": "raw", "label": "22,637 Reviews Dataset", "sublabel": "Raw Customer Text"},
            {"id": "prep", "label": "NLP Preprocessing", "sublabel": "Cleaning & TF-IDF"},
            {"id": "clf", "label": "Logistic Regression", "sublabel": "81.89% Accuracy"},
            {"id": "aspect", "label": "Aspect & Quality Engine", "sublabel": "Fit, Comfort, Similarity"},
            {"id": "dash", "label": "Streamlit + Plotly", "sublabel": "Interactive Analytics"},
        ],
        "technologies": ["Python", "Pandas", "NumPy", "Scikit-learn", "NLP", "Streamlit", "Plotly"],
        "features": [
            "Trained TF-IDF + Logistic Regression sentiment classifier achieving 81.89% accuracy",
            "Aspect-based analysis covering fit, design, fabric, comfort, and durability",
            "Heuristic review quality scoring to highlight informative feedback",
            "Similar and duplicate review detection across 22,637 records",
            "Interactive Streamlit and Plotly dashboard for trend exploration",
        ],
        "contributions": [
            "Executed exploratory data analysis and NLP preprocessing across 22,637 customer reviews.",
            "Trained, tuned, and evaluated the Scikit-learn TF-IDF + Logistic Regression sentiment model.",
            "Engineered heuristic review quality scoring, aspect extraction, and duplicate review detection.",
            "Built the interactive Streamlit dashboard with Plotly charts for business exploration.",
        ],
        "github_url": "https://github.com/vidyanshu01/ReviewIQ",
        "live_url": "https://reviewiq-eyb6happbrhw4eoyzzngdtq.streamlit.app/",
        "api_url": None,
        "screenshots": [
            {
                "title": "Sentiment & Aspect Distribution Dashboard",
                "caption": "Interactive Plotly breakdown across product fit, design, fabric, comfort, and durability.",
            },
            {
                "title": "Review Quality & Similarity Explorer",
                "caption": "Filtering high-signal reviews and detecting duplicate text entries.",
            },
        ],
        "display_order": 2,
    },
    {
        "slug": "cloudimage",
        "title": "CloudImage",
        "short_tag": "Deployed FastAPI Cloud Service",
        "category": "Python Backend / Image Processing",
        "status": "Live",
        "summary": (
            "A deployed full-stack cloud image processing service with a FastAPI backend, "
            "Argon2 + JWT authentication, PostgreSQL persistence, Pillow transformations, and "
            "Backblaze B2 object storage."
        ),
        "problem_statement": (
            "Web applications handling user-uploaded images require secure authentication, "
            "strict file/dimension validation, efficient image transformations, and durable "
            "cloud object storage rather than ephemeral server disk."
        ),
        "solution": (
            "Engineered a containerized FastAPI REST API integrated with PostgreSQL (SQLAlchemy), "
            "Argon2 password hashing, JWT authentication, Pillow processing workflows, and Boto3-powered "
            "Backblaze B2 cloud storage, paired with a React frontend on Vercel and API hosting on Render."
        ),
        "architecture_summary": (
            "Authenticated React requests hit FastAPI on Render, where JWT tokens are verified, "
            "metadata is persisted in PostgreSQL, images are validated/transformed with Pillow, "
            "and binaries are stored in Backblaze B2 via Boto3."
        ),
        "architecture_nodes": [
            {"id": "react", "label": "React Frontend", "sublabel": "Deployed on Vercel"},
            {"id": "fastapi", "label": "FastAPI REST API", "sublabel": "JWT + Argon2 Auth (Render)"},
            {"id": "pillow", "label": "Pillow Processor", "sublabel": "Validation & Transforms"},
            {"id": "pg", "label": "PostgreSQL", "sublabel": "SQLAlchemy Metadata"},
            {"id": "b2", "label": "Backblaze B2", "sublabel": "S3-Compatible via Boto3"},
        ],
        "technologies": [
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
        "features": [
            "Secure user registration and login using Argon2 hashing and JWT tokens",
            "Image upload, transformation, preview, and download workflows via Pillow",
            "Strict file validation, format handling, and image size/dimension checks",
            "S3-compatible cloud storage integration with Backblaze B2 using Boto3",
            "Docker Compose containerization and automated GitHub Actions CI pipeline",
        ],
        "contributions": [
            "Architected and built the FastAPI backend, SQLAlchemy models, and REST endpoints.",
            "Implemented Argon2 + JWT authentication and PostgreSQL persistence.",
            "Integrated Backblaze B2 object storage via Boto3 and built Pillow validation/transformation pipelines.",
            "Containerized backend services with Docker Compose, configured GitHub Actions CI, and deployed to Render & Vercel.",
        ],
        "github_url": "https://github.com/vidyanshu01/cloud-image-processor",
        "live_url": "https://cloud-image-processor-nine.vercel.app/login",
        "api_url": "https://cloudimage-api-latest.onrender.com",
        "screenshots": [
            {
                "title": "Authentication & Cloud Upload Workspace",
                "caption": "Live React login and workspace connected to FastAPI on Render.",
            },
            {
                "title": "Image Transformation & B2 Storage Flow",
                "caption": "Server-side Pillow processing and Backblaze B2 cloud persistence.",
            },
        ],
        "display_order": 3,
    },
    {
        "slug": "phishing-detection",
        "title": "Phishing Detection System",
        "short_tag": "MLOps Classification Pipeline",
        "category": "Machine Learning / MLOps",
        "status": "Completed",
        "summary": (
            "A machine learning-based phishing detection system designed to classify potentially "
            "malicious URLs with structured data validation, reproducible training pipelines, "
            "MLflow tracking, and CI/CD automation."
        ),
        "problem_statement": (
            "Phishing attacks rely on deceptive URLs that evolve rapidly; ad-hoc notebook models "
            "lack data schema validation, experiment reproducibility, and automated deployment pipelines."
        ),
        "solution": (
            "Developed an end-to-end MLOps pipeline with automated data validation, Scikit-learn "
            "model training and evaluation, MLflow experiment tracking, a Flask prediction API, "
            "Docker containerization, and GitHub Actions automation."
        ),
        "architecture_summary": (
            "URL features pass through validation and training stages tracked in MLflow, producing "
            "a serialized classifier served by Flask inside a Docker container automated via GitHub Actions."
        ),
        "architecture_nodes": [
            {"id": "data", "label": "URL Dataset", "sublabel": "Feature Extraction"},
            {"id": "val", "label": "Data Validation", "sublabel": "Schema & Drift Checks"},
            {"id": "train", "label": "Training Pipeline", "sublabel": "Scikit-learn + MLflow"},
            {"id": "flask", "label": "Flask Prediction API", "sublabel": "Real-Time Inference"},
            {"id": "ci", "label": "Docker + GH Actions", "sublabel": "Automated Packaging"},
        ],
        "technologies": ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask", "Docker", "GitHub Actions", "MLflow"],
        "features": [
            "Structured data ingestion and validation before training",
            "Reproducible Scikit-learn training and prediction pipelines",
            "Experiment tracking and model metric logging with MLflow",
            "Flask REST endpoint for URL classification inference",
            "Docker containerization and GitHub Actions CI/CD workflow",
        ],
        "contributions": [
            "Built modular data validation, transformation, and Scikit-learn training pipelines.",
            "Integrated MLflow to track parameters, classification metrics, and model artifacts.",
            "Exposed inference through a Flask backend and packaged the application using Docker and GitHub Actions.",
        ],
        "github_url": "https://github.com/vidyanshu01/networksecurity",
        "live_url": None,
        "api_url": None,
        "screenshots": [
            {
                "title": "MLflow Experiment Comparison",
                "caption": "Model evaluation metrics and run tracking across training iterations.",
            },
            {
                "title": "Flask URL Prediction Interface",
                "caption": "Real-time phishing risk classification response view.",
            },
        ],
        "display_order": 4,
    },
    {
        "slug": "credit-risk-loan-decisioning",
        "title": "Credit Risk & Loan Decisioning",
        "short_tag": "Financial ML Risk Scoring",
        "category": "Machine Learning / Financial Analytics",
        "status": "Completed",
        "summary": (
            "A machine learning project focused on credit risk prediction and loan decisioning "
            "using large-scale financial datasets, engineered risk features, and gradient-boosted classification."
        ),
        "problem_statement": (
            "Financial lending requires accurate default-risk assessment across noisy, imbalanced, "
            "high-volume borrower records where false negatives carry direct financial loss."
        ),
        "solution": (
            "Processed large-scale financial tabular data using Pandas and NumPy, engineered "
            "domain-informed borrower risk ratios, and trained/evaluated Scikit-learn and XGBoost "
            "classifiers for reliable credit risk scoring."
        ),
        "architecture_summary": (
            "Large financial tables are cleaned and transformed into borrower risk features, trained "
            "with XGBoost and Scikit-learn baselines, and evaluated for risk-calibrated loan decisioning."
        ),
        "architecture_nodes": [
            {"id": "fin", "label": "Financial Dataset", "sublabel": "Large-Scale Tabular Data"},
            {"id": "fe", "label": "Feature Engineering", "sublabel": "Pandas & NumPy Ratios"},
            {"id": "xgb", "label": "XGBoost & Scikit-learn", "sublabel": "Risk Classification"},
            {"id": "eval", "label": "Model Evaluation", "sublabel": "ROC-AUC & Precision-Recall"},
            {"id": "dec", "label": "Loan Decisioning", "sublabel": "Risk Tier Scoring"},
        ],
        "technologies": ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Machine Learning"],
        "features": [
            "Large-scale financial dataset cleaning and missing-value imputation",
            "Domain-driven feature engineering with Pandas and NumPy",
            "Gradient-boosted risk modeling using XGBoost and Scikit-learn",
            "Rigorous classification evaluation for imbalanced credit defaults",
            "Structured risk scoring to support loan approval decisions",
        ],
        "contributions": [
            "Performed large-scale financial EDA, outlier handling, and feature engineering.",
            "Trained and benchmarked Scikit-learn baselines against XGBoost classifiers.",
            "Evaluated classification performance with risk-focused metrics to support decision thresholds.",
        ],
        "github_url": "https://github.com/vidyanshu01/Credit-Risk",
        "live_url": None,
        "api_url": None,
        "screenshots": [
            {
                "title": "Feature Importance & Risk Drivers",
                "caption": "XGBoost feature importance ranking financial indicators.",
            },
            {
                "title": "Model Evaluation & Threshold Analysis",
                "caption": "Classification curves and default risk tier segmentation.",
            },
        ],
        "display_order": 5,
    },
]


async def seed_projects(session: AsyncSession) -> int:
    """Insert missing projects and sync verified repo/live URLs idempotently."""
    changed = 0
    for item in SEED_PROJECTS:
        stmt = select(Project).where(Project.slug == item["slug"])
        existing = (await session.execute(stmt)).scalar_one_or_none()
        if existing is None:
            session.add(Project(**item))
            changed += 1
        elif (
            getattr(existing, "github_url", None) != item["github_url"]
            or getattr(existing, "live_url", None) != item["live_url"]
            or getattr(existing, "status", None) != item["status"]
        ):
            existing.github_url = item["github_url"]
            existing.live_url = item["live_url"]
            existing.status = item["status"]
            changed += 1
    if changed:
        await session.commit()
    return changed
