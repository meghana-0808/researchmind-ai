# Software Architecture Document (SAD)
## Project: ResearchMind AI (MVP Edition)
### Document Version: 1.2.0
### Authors: Principal Software Architect
### Date: July 9, 2026

---

## 1. Overall Architecture

ResearchMind AI is built using a decoupled monolithic architecture, optimized for a single-developer 5–6 day MVP. The architecture eliminates complex infrastructure layers like API gateways and independent distributed workers, opting instead for a highly maintainable **Next.js frontend** communicating directly with a modular **FastAPI backend**.

Asynchronous operations (e.g., PDF parsing and embedding extraction) are handled in-process via FastAPI's native `BackgroundTasks` framework, removing the need for Celery, Redis, and external broker queues.

To ensure long-term sustainability and model agnostic flexibility, the backend decouples core business logic from direct model integrations by routing all LLM and embedding requests through an isolated **AI Layer**.

```mermaid
graph TD
    Client[Frontend Client SPA: Next.js/Vercel]
    CoreAPI[Core API Server: FastAPI/Railway]
    AILayer[AI Layer: Abstraction & Routing]
    
    SupabaseAuth[Auth Service: Supabase Auth]
    SupabaseStorage[File Storage: Supabase Storage]
    SupabaseDB[Database: Supabase PostgreSQL + pgvector]
    
    Gemini[Gemini Provider]
    OpenAI[OpenAI Provider]

    Client -->|REST API / SSE Streams| CoreAPI
    Client -->|OAuth Authentication| SupabaseAuth
    CoreAPI -->|User Authentication Verification| SupabaseAuth
    CoreAPI -->|Read/Write File Blobs| SupabaseStorage
    CoreAPI -->|Read/Write Metadata & Query Vectors| SupabaseDB
    CoreAPI -->|Request Synthesis & Chat| AILayer
    
    AILayer --> Gemini
    AILayer --> OpenAI
```

The system is organized into three tier layers:
1.  **Client Tier:** A Next.js application deployed to Vercel, handling client-side state, user interactions, and canvas-based PDF rendering.
2.  **Application Tier:** A single FastAPI application hosted on Railway. The backend uses modular service modules (Auth, Projects, RAG, Summaries, Lit Reviews) and delegates LLM tasks through the AI Layer.
3.  **Data Tier (Supabase):** Consolidates database, vector search, file storage, and authentication into a single Supabase instance.

---

## 2. High-Level Component Diagram

This diagram maps the internal components of the frontend and backend workspaces.

```mermaid
component
    subgraph Frontend_App ["Next.js Frontend (Vercel)"]
        State[Zustand State Store]
        PDFRender[PDF.js Renderer]
        WorkspaceEditor[Markdown Synthesis Workspace]
    end

    subgraph Backend_API ["FastAPI Backend (Railway)"]
        Router[API Router]
        Services[Business Services]
        
        subgraph AI_Package ["AI Package (app/ai)"]
            AILayer[AI Layer Interface]
            PromptMgr[Prompt Management]
            RAGEngine[RAG: Retriever & Generator]
            Providers[Providers: Gemini, OpenAI]
        end
        
        subgraph Async_Tasks ["FastAPI Background Tasks"]
            Parser[PDF Extraction Engine]
            Chunker[Recursive Character Splitter]
            EmbeddingGenerator[Embedding API Client]
        end
    end

    subgraph Supabase_Services ["Supabase BaaS Suite"]
        Auth[Supabase Auth]
        DB[(PostgreSQL + pgvector)]
        StorageBucket[Supabase Storage Bucket]
    end

    State --> Router
    PDFRender --> StorageBucket
    Router --> Services
    Services --> DB
    Services --> AILayer
    AILayer --> Providers
    RAGEngine --> DB
    
    Router -->|Triggers Background Job| Parser
    Parser --> StorageBucket
    Parser --> Chunker
    Chunker --> EmbeddingGenerator
    EmbeddingGenerator --> DB
```

---

## 3. Frontend Architecture

The frontend is built on **Next.js (App Router)** as a Single Page Application (SPA) deploying directly to Vercel's global Edge Network.

*   **State Management (Zustand):** Lightweight, externalized, reactive state machine split into discrete slices:
    *   `AuthSlice`: Token storage, user metadata, and subscription status.
    *   `ProjectSlice`: Active project hierarchy, list of documents, folder paths.
    *   `WorkspaceSlice`: Active document ID, layout divider coordinates, and zoom metrics.
    *   `ChatSlice`: Stream message lists, citation highlight overlays, and pending token processing indicator.
*   **PDF Rendering Engine:** Utilizes a client-side fork of **PDF.js** executing in a dedicated Web Worker to parse and draw page layouts on high-density canvas elements. Enables inline text highlighting coordinates to be matched exactly to document positions.
*   **Markdown Synthesis Workspace:** Implements rendering of generated literature reviews using **React Markdown**. To maintain a simplified MVP, the workspace focuses on static parsing and display with direct support for **Export Markdown** and **Export PDF** actions. Full rich-text editing engines (such as ProseMirror or Lexical) are deferred and can be introduced in future versions if complex inline editing capabilities are required.


---

## 4. Backend Architecture

The backend is a monolithic FastAPI application written in Python. It avoids microservices, keeping code organized inside a modular package layout. Crucially, the backend decouples AI infrastructure (LLM interfaces, prompting pipelines, vector indexes) from business logic services (project directories, folder mappings, document metadata status). Separating AI infrastructure from business services ensures that changes to model APIs, prompt strategies, or chunking methodologies do not bleed into basic database or directory management services, vastly improving maintenance simplicity and scalability.

*   **Modular API Core:** FastAPI routes request payloads directly to isolated business logic services (`services/project_service.py`, `services/document_service.py`, `services/chat_service.py`, etc.).
*   **AI Package Separation:** All AI-specific tasks reside in the `ai/` package, separating vendor implementations and retrieval algorithms from standard metadata operations.
*   **In-Process Background Tasks:** When a PDF is uploaded, FastAPI saves database entries with a `processing` status, launches a thread-safe `BackgroundTasks` job to extract and embed text, and returns an immediate HTTP `202 Accepted` response. This eliminates the need for Celery, Redis queue configurations, and separate container hosts.
*   **Local PDF Processing:** The server downloads the file from Supabase Storage temporary URLs, processes the text locally, and handles embedding API requests asynchronously.

### 4.1. AI Provider Pattern
The `backend/app/ai/` package implements a clean Provider Pattern to decouple LLM calls from core services. Every AI provider inherits from a common base provider class (`base_provider.py`) defining the interface responsibilities:
* `generate_chat()`: For conversational context-based queries.
* `generate_summary()`: For structural document summarization.
* `generate_literature_review()`: For generating multi-document narratives.
* `generate_comparison()`: For extracting comparative grids.
* `generate_embeddings()`: For text-to-vector computation.

The business service layer invokes actions via a single interface (`AILayer`). It remains agnostic of the actual model executing the prompt (OpenAI or Gemini), resolving vendor lock-in.

### 4.2. Prompt Management
System prompts are treated as configuration artifacts rather than hardcoded string logic. All prompts reside within `backend/app/ai/prompts/` and are isolated by feature area:
* `chat_prompt.py`: Prompts for citation-grounded conversational thread completion.
* `summary_prompt.py`: Prompt templates enforcing the standard (Objective, Methodology, Findings, Limitations) output formats.
* `comparison_prompt.py`: Matrix-generation formatting templates.
* `literature_review_prompt.py`: Guidance models detailing tone, synthesis rules, and paragraph styling.

Placing prompts in isolated files ensures that prompt updates can be made independently without risking logical errors in business services, enabling designers or engineers to optimize model behavior safely.

### 4.3. Future Extensibility
By defining strict interfaces (`BaseProvider`), new providers (e.g. `ClaudeProvider`, `DeepSeekProvider`, or a local `LlamaProvider`) can be integrated simply by writing a new provider class inside `backend/app/ai/providers/` and registering its alias in the model dropdown mapper. The rest of the application remains unchanged, ensuring the system can scale as new open-source or commercial models emerge.

---

## 5. AI Pipeline

The semantic search and retrieval lifecycle utilizes a strict Retrieval-Augmented Generation (RAG) framework focused on citation safety.

```mermaid
flowchart TD
    subgraph Ingestion_Flow ["Ingestion Pipeline"]
        PDF[Raw PDF Upload] --> Parse[Extract Text Content]
        Parse --> Chunk[Recursive Character Splitter]
        Chunk --> Embed[Compute Vector Embeddings: text-embedding-3-small]
        Embed --> Index[Upsert Vectors with Metadata to pgvector]
    end

    subgraph Retrieval_RAG_Flow ["Retrieval & Generation Loop"]
        Query[User Question / Matrix Request] --> QueryEmbed[Convert Query to Vector Embedding]
        QueryEmbed --> SimilaritySearch[Semantic Similarity Query: Cosine Similarity]
        Index -.-> SimilaritySearch
        SimilaritySearch --> FilterDocs[Filter Top-5 Chunks by Project ID / Doc ID]
        FilterDocs --> PromptCompile[Compile Grounded Context Prompt]
        PromptCompile --> LLMCall[Stream Token Generation with citations]
        LLMCall --> ClientStream[Render Response with Clickable Page Targets]
    end
```

### 5.1. Processing Standards
*   **Text Chunking:** Chunks are sliced using a *Recursive Character Text Splitter*. The target chunk length is **1,000 characters** with an overlap buffer of **200 characters** to prevent semantic loss at boundaries.
*   **Embedding Model:** Standardized on `text-embedding-3-small` (1536 dimensions) for optimal cost, embedding speed, and semantic precision.
*   **Vector Search & Filtering:** All queries employ cosine similarity search, filtered strictly by the user's active `project_id` to guarantee database security.
*   **Token Streaming:** Core LLM completions are streamed directly to the frontend via Server-Sent Events (SSE), keeping interface response times under 1.5 seconds.

---

## 6. Authentication Flow

Authentication is managed via an OAuth 2.0 flow using **Supabase Auth**. The client receives a JWT that is passed on to the API server inside the `Authorization: Bearer <JWT>` header.

```mermaid
sequenceDiagram
    autonumber
    actor User as Researcher Browser
    participant Client as Next.js SPA
    participant Auth as Supabase Auth Service
    participant API as Core Backend API (FastAPI)
    
    User->>Client: Input email for Magic Link
    Client->>Auth: Request Magic Link sign-in
    Auth-->>User: Dispatch authentication email containing OTP Token
    User->>Auth: Click Email link (Redirect with access token)
    Auth-->>Client: Returns JWT Access Token & Refresh Token
    Client->>API: GET /api/v1/projects (Authorization: Bearer <JWT>)
    API->>API: Validate JWT signature against Supabase public keys
    API-->>Client: Return User Projects list (JSON)
```

---

## 7. Database Design

We use a relational database hosted on **Supabase PostgreSQL** to store user libraries, folders, and message records.

```mermaid
erDiagram
    USERS {
        uuid id PK
        string email
        timestamp created_at
    }
    PROJECTS {
        uuid id PK
        uuid user_id FK
        string name
        timestamp created_at
    }
    DOCUMENTS {
        uuid id PK
        uuid project_id FK
        string title
        string authors
        string publication_year
        string file_url
        string doc_status
        timestamp created_at
    }
    CHATS {
        uuid id PK
        uuid project_id FK
        uuid active_document_id FK
        string title
        timestamp created_at
    }
    MESSAGES {
        uuid id PK
        uuid chat_id FK
        string sender_role
        string content
        json citations_metadata
        timestamp created_at
    }
    LITERATURE_REVIEWS {
        uuid id PK
        uuid project_id FK
        string title
        string markdown_content
        json referenced_document_ids
        timestamp created_at
    }

    USERS ||--o{ PROJECTS : owns
    PROJECTS ||--o{ DOCUMENTS : contains
    PROJECTS ||--o{ CHATS : hosts
    PROJECTS ||--o{ LITERATURE_REVIEWS : groups
    DOCUMENTS ||--o{ CHATS : referenced_by
    CHATS ||--o{ MESSAGES : stores
```

---

## 8. Vector Database Design

The semantic index space runs within the same database engine using the PostgreSQL **pgvector** extension.

### 8.1. Semantic Chunk Schema
```json
{
  "chunk_id": "uuid PK",
  "document_id": "uuid FK (references DOCUMENTS.id)",
  "project_id": "uuid FK (references PROJECTS.id)",
  "page_number": "integer",
  "text_content": "text",
  "embedding": "vector (1536 dimensions)"
}
```

### 8.2. Vector Search Optimization
*   **Indexing Method:** HNSW (Hierarchical Navigable Small World) index constructed over cosine distance parameters.
*   **Index Parameters:** `m=16`, `ef_construction=64` to prioritize search accuracy over index creation latency (crucial for pinpointing specific academic paragraphs).
*   **Data Partitioning:** Queries are scoped to the active project context via a primary `project_id` filter metadata index.

---

## 9. Folder Structure

The repository is simplified from a multi-app monorepo to a clean, dual-folder structure.

```
researchmind-ai/
├── frontend/                   # Next.js SPA frontend (Vercel)
│   ├── public/                 # Static assets and PDF worker builds
│   ├── src/
│   │   ├── components/         # UI Elements (Sidebar, PDF viewer, Chat)
│   │   ├── hooks/              # Custom React hooks (useChat, usePDF)
│   │   ├── store/              # Zustand state slices
│   │   └── app/                # Next.js pages (App Router)
│   ├── package.json
│   └── next.config.js
├── backend/                    # FastAPI python app (Railway)
│   ├── app/
│   │   ├── api/                # FastAPI routing paths (v1 endpoints)
│   │   ├── ai/                 # Core AI & LLM integration modules
│   │   │   ├── providers/      # Concrete model API wrappers
│   │   │   │   ├── base_provider.py
│   │   │   │   ├── gemini_provider.py
│   │   │   │   └── openai_provider.py
│   │   │   ├── rag/            # Semantic indexing & search
│   │   │   │   ├── retriever.py
│   │   │   │   ├── generator.py
│   │   │   │   ├── embeddings.py
│   │   │   │   └── pipeline.py
│   │   │   └── prompts/        # Isolated prompt templates
│   │   │       ├── chat_prompt.py
│   │   │       ├── summary_prompt.py
│   │   │       ├── comparison_prompt.py
│   │   │       └── literature_review_prompt.py
│   │   ├── services/           # Relational metadata CRUD operations
│   │   │   ├── project_service.py
│   │   │   ├── document_service.py
│   │   │   ├── chat_service.py
│   │   │   ├── summary_service.py
│   │   │   ├── comparison_service.py
│   │   │   └── literature_review_service.py
│   │   ├── core/               # Database setups, Supabase settings
│   │   ├── models/             # SQL Alchemy schemas (metadata)
│   │   ├── schemas/            # Pydantic payloads
│   │   ├── utils/              # Utility helpers
│   │   └── main.py             # App initialization
│   ├── requirements.txt
│   └── Dockerfile
├── docs/                       # Specifications (PRD, UI/UX, Architecture)
├── docker/                     # Local development docker compose templates
├── README.md
├── LICENSE
└── .gitignore
```

---

## 10. API Design

The API implements RESTful JSON patterns for standard CRUD operations and streams completions via Server-Sent Events (SSE).

### 10.1. Endpoints

#### 1. POST /api/v1/documents/upload
*   **Description:** Initiates local PDF upload and enqueues background parsing task.
*   **Headers:** `Content-Type: multipart/form-data`, `Authorization: Bearer <JWT>`
*   **Payload:** Form data containing PDF binary and target `project_id`.
*   **Response:** `202 Accepted`
```json
{
  "document_id": "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
  "status": "processing",
  "message": "Parsing task enqueued."
}
```

#### 2. POST /api/v1/chats/query
*   **Description:** Executes a single or multi-paper RAG query.
*   **Headers:** `Authorization: Bearer <JWT>`
*   **Request Payload:**
```json
{
  "project_id": "a92e4fae-7dec-11d0-a765-00a0c91e6bf6",
  "document_ids": ["f81d4fae-7dec-11d0-a765-00a0c91e6bf6"],
  "model_selection": "claude-3-5-sonnet-20240620",
  "query": "What datasets were utilized in the experiments?"
}
```
*   **Response:** Standard stream response (Server-Sent Events) containing text chunks and final citation annotations:
```json
{
  "type": "text",
  "content": "The authors evaluated their model on the WMT 2014 English-to-German dataset"
}
...
{
  "type": "citations",
  "references": [
    {
      "document_id": "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
      "page_number": 7,
      "text_snippet": "We used the standard WMT 2014 English-to-German translation tasks..."
    }
  ]
}
```

#### 3. POST /api/v1/matrices/generate
*   **Description:** Compiles a comparative matrix grid for selected documents.
*   **Headers:** `Authorization: Bearer <JWT>`
*   **Request Payload:**
```json
{
  "project_id": "a92e4fae-7dec-11d0-a765-00a0c91e6bf6",
  "document_ids": [
    "f81d4fae-7dec-11d0-a765-00a0c91e6bf6",
    "b73d4fae-7dec-11d0-a765-00a0c91e6bf6"
  ],
  "dimensions": ["Datasets", "Accuracy", "Limitations"]
}
```
*   **Response:**
```json
{
  "matrix_id": "e92f4fae-7dec-11d0-a765-00a0c91e6bf6",
  "markdown_content": "| Dimension | Paper A | Paper B |\n| --- | --- | --- |\n| Datasets | WMT 2014 | HumanEval |"
}
```

---

## 11. Sequence Diagram: Document Ingestion Pipeline

This trace maps the simplified, in-process upload and extraction flow.

```mermaid
sequenceDiagram
    autonumber
    actor Browser as Researcher Browser
    participant Server as FastAPI Server (Railway)
    participant Storage as Supabase Storage
    participant DB as Supabase PostgreSQL
    
    Browser->>Server: POST /api/v1/documents/upload (PDF File + Project ID)
    Server->>Storage: Upload raw PDF binary to 'documents' bucket
    Storage-->>Server: Return permanent Object URL
    Server->>DB: Insert row in DB with 'processing' status
    Server->>Server: Spawn FastAPI 'BackgroundTask' thread (doc_id)
    Server-->>Browser: Return 202 Accepted (doc_id)
    
    Note over Server: Background Task executes in thread pool
    Server->>Storage: Retrieve PDF binary
    Server->>Server: Parse text, metadata & split pages
    Server->>Server: Generate recursive chunks (1000 chars)
    Server->>Server: Call embedding API for each chunk
    Server->>DB: Upsert semantic vectors + metadata to pgvector
    Server->>DB: Mark doc_id status as 'indexed' in SQL DB
```

---

## 12. Deployment Architecture

Our cloud deployment topology uses serverless hosting for UI components and container orchestration for resource-intensive APIs.

```mermaid
graph TD
    subgraph Vercel_Host ["Vercel Global Edge"]
        Frontend[Next.js Client]
    end

    subgraph Railway_Host ["Railway Platform"]
        Backend[FastAPI Core Server]
        AILayer[AI Abstraction Layer]
    end

    subgraph Supabase_BaaS ["Supabase Cloud"]
        Auth[Supabase Auth]
        SBucket[Supabase Storage Bucket]
        Postgres[PostgreSQL + pgvector]
    end

    subgraph Model_APIs ["Upstream Models"]
        Gemini[Gemini API]
        OpenAI[OpenAI API]
    end

    Frontend -->|HTTP / SSE requests| Backend
    Frontend -->|Auth sessions| Auth
    Backend -->|Verify session token| Auth
    Backend -->|Read/Write PDF files| SBucket
    Backend -->|SQL CRUD & Vector Queries| Postgres
    Backend -->|Route AI Requests| AILayer
    
    AILayer --> Gemini
    AILayer --> OpenAI
```

---

## 13. Security Architecture

Our defense-in-depth model prevents data leaks and manages API key transactions securely.

*   **Row Level Security (RLS):** Implemented in the PostgreSQL database layer. All SELECT, UPDATE, and DELETE operations must filter through a `user_id = auth.uid()` constraint to prevent cross-user data leakage.
*   **LLM Data Isolation:** API calls to OpenAI and Anthropic are routed through an internal proxy service that scrubs metadata, enforces zero-data-retention (ZDR) headers, and prevents our providers from using researcher uploads for baseline model training.
*   **Storage Access Controls:** Direct access to PDF uploads in Supabase Storage is blocked. The Core API generates short-lived, presigned storage URLs (expiring in 15 minutes) only when an authenticated user requests a document download.
*   **Token Rate Limiting:** Enforces maximum API call limits using a sliding window algorithm managed in FastAPI memory cache (or simple middleware limits) to protect against budget depletion.

---

## 14. Scalability Strategy

To keep infrastructure costs manageable while maintaining low latency during high traffic, we implement the following resource management plan:

*   **FastAPI Worker Scaling:** The FastAPI application running on Railway scales vertically or horizontally using basic Railway scaling settings as user counts expand.
*   **Vector Query Optimization:** We use pgvector metadata pre-filtering (rather than post-filtering). By passing the target `project_id` alongside the semantic search query, the engine limits similarity calculations to that specific project folder, keeping search latency below 50ms.
*   **Database Connection Pooling:** Utilizes Supabase's built-in transaction pooling (PgBouncer) to manage concurrent API connection queries efficiently.

---

## 15. Technology Stack Justification

| Layer | Selected Tech | Rationale for Selection |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (React)** | Server-side rendering (SSR) capabilities for the landing page, clean folder structures, and easy deployment to Vercel. |
| **State Management** | **Zustand** | Significantly lower boilerplates and render cycles compared to Redux; essential for maintaining performance in split-screen PDF workflows. |
| **Backend Framework** | **FastAPI (Python)** | High-performance async API execution with built-in background thread runner, and native support for Python-centric AI libraries (LangChain, LlamaIndex). |
| **Relational Database** | **Supabase PostgreSQL** | Fast, hosted PostgreSQL cluster with native support for row-level security (RLS) policies and direct relational joins. |
| **Vector Engine** | **pgvector** | Run embeddings index within PostgreSQL. Avoids managing a separate vector database (e.g. Pinecone) for the MVP. |
| **File Storage** | **Supabase Storage** | Built-in S3-compatible asset bucket managed through the same SDK client as database and authentication layers. |
