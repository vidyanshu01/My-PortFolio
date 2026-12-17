# Engineering Projects

## 1. AgentX — Agentic AI & RAG Framework
- **Category:** Agentic AI / RAG / LLM Applications
- **Status:** In Development
- **Technologies:** Python, FastAPI, PostgreSQL, pgvector, LangGraph, LLMs, Streamlit
- **Overview:** An enterprise-oriented Agentic AI framework designed to build intelligent systems capable of document understanding, retrieval, and context-aware question answering.
- **Technical Highlights:** Agentic AI workflow orchestration with LangGraph, automated document ingestion, dense embedding generation, vector similarity search in PostgreSQL with pgvector, Retrieval-Augmented Generation (RAG), and a modular FastAPI backend connected to a Streamlit interface.

## 2. ReviewIQ — Product Review Intelligence System
- **Category:** Data Science / NLP / Review Intelligence
- **Status:** Live (Deployed)
- **GitHub:** https://github.com/vidyanshu01/ReviewIQ
- **Live Demo:** https://reviewiq-eyb6happbrhw4eoyzzngdtq.streamlit.app/
- **Technologies:** Python, Pandas, NumPy, Scikit-learn, NLP, Streamlit, Plotly
- **Overview:** An AI-powered review intelligence platform that analyzes 22,637 customer reviews to extract sentiment, uncover aspect patterns, score review quality, and detect duplicate reviews.
- **Technical Highlights:**
  - Preprocessed and analyzed 22,637 customer reviews.
  - Built a TF-IDF + Logistic Regression sentiment classification model achieving **81.89% accuracy**.
  - Implemented aspect-based analysis for fit, design, fabric, comfort, and durability.
  - Added heuristic review quality scoring and similar/duplicate review detection.
  - Deployed an interactive Streamlit and Plotly analytics dashboard.

## 3. CloudImage — Cloud Image Processing Service
- **Category:** Python Backend / Image Processing
- **Status:** Live (Deployed)
- **GitHub:** https://github.com/vidyanshu01/cloud-image-processor
- **Technologies:** Python, FastAPI, React, PostgreSQL, SQLAlchemy, Docker, Docker Compose, JWT, Argon2, Pillow, Boto3, Backblaze B2, GitHub Actions, Vercel, Render
- **Live Frontend:** https://cloud-image-processor-nine.vercel.app/login
- **Live Backend API:** https://cloudimage-api-latest.onrender.com
- **Overview:** A deployed full-stack cloud image processing service enabling authenticated users to upload, validate, transform, preview, and download images.
- **Architecture & Highlights:**
  - React frontend deployed on Vercel communicating with a FastAPI REST API deployed on Render.
  - Secure authentication implemented with Argon2 password hashing and JWT tokens.
  - PostgreSQL + SQLAlchemy for relational user and image metadata storage.
  - Image validation, format handling, and transformations built with Pillow.
  - S3-compatible Backblaze B2 object storage integrated via Boto3.
  - Containerized with Docker Compose and automated CI testing via GitHub Actions.

## 4. Phishing Detection System
- **Category:** Machine Learning / MLOps
- **Status:** Completed
- **GitHub:** https://github.com/vidyanshu01/networksecurity
- **Technologies:** Python, Scikit-learn, Pandas, NumPy, Flask, Docker, GitHub Actions, MLflow
- **Overview:** A machine learning-based phishing detection system designed to classify potentially malicious URLs.
- **Technical Highlights:** Structured data validation, reproducible Scikit-learn training and prediction pipelines, experiment tracking and evaluation with MLflow, Flask inference API, Docker containerization, and GitHub Actions automation.

## 5. Credit Risk & Loan Decisioning
- **Category:** Machine Learning / Financial Analytics
- **Status:** Completed
- **GitHub:** https://github.com/vidyanshu01/Credit-Risk
- **Technologies:** Python, Pandas, NumPy, Scikit-learn, XGBoost, Machine Learning
- **Overview:** A machine learning project focused on credit risk prediction and loan decisioning using large-scale financial datasets.
- **Technical Highlights:** Large-scale financial data preprocessing, domain feature engineering with Pandas and NumPy, XGBoost and Scikit-learn classification, and risk-focused model evaluation.
