# Roadmap

This roadmap outlines the development phases, deliverables, and tasks for the ResearchMind AI Minimum Viable Product (MVP). It is structured to guide engineering execution from foundation to deployment, aligned with our decoupled monolithic architecture.

---

## Phase 1 – Foundation

Establish the core repository setup, local developer environment, authentication flow, and base framework structures for both frontend and backend tiers.

### Goals
- Initialize local and containerized development workflows.
- Set up database services, storage buckets, and user authentication schemas.
- Implement the baseline Next.js frontend and FastAPI backend applications.

### Deliverables
- Dual-folder repository structure (`frontend/` and `backend/`).
- Docker Compose configuration for local database testing.
- Integrated authentication service with secure session persistence.

### Tasks
- [ ] **Project Initialization**
  - [ ] Initialize git repository and standard `.gitignore` rules.
  - [ ] Scaffold Next.js application in `frontend/` using App Router.
  - [ ] Scaffold FastAPI python project in `backend/` using modular package layout.
- [ ] **Frontend Infrastructure**
  - [ ] Configure standard styling systems and utility frameworks.
  - [ ] Set up Zustand client-side state slices for auth, projects, and chat.
- [ ] **Backend Framework**
  - [ ] Set up main FastAPI server router configuration.
  - [ ] Integrate local background task thread executor.
- [ ] **Docker Configuration**
  - [ ] Create `backend/Dockerfile` for multi-stage python builds.
  - [ ] Create `docker-compose.yml` to orchestrate local PostgreSQL database with pgvector.
- [ ] **Supabase Setup**
  - [ ] Provision database tables for users, projects, documents, and chats.
  - [ ] Create and configure Supabase Storage bucket for PDF file uploads.
  - [ ] Apply Row-Level Security (RLS) policies on database tables.
- [ ] **Authentication Implementation**
  - [ ] Integrate Supabase Auth SDK on the frontend client.
  - [ ] Build basic signup, login, and password reset views.
  - [ ] Implement JWT signature verification middleware in the FastAPI backend.

---

## Phase 2 – Project Management

Implement the data schemas, APIs, and UI views required for researchers to organize their literature folders and browse their libraries.

### Goals
- Enable user-specific workspace isolation.
- Build folder-style project directories.
- Create a high-density, command-navigable landing dashboard.

### Deliverables
- Relational projects database schemas and API CRUD endpoints.
- Landing dashboard displaying recently accessed literature and project grids.

### Tasks
- [ ] **Projects & Folders**
  - [ ] Implement database migration files for the `projects` table.
  - [ ] Create RESTful FastAPI routes for creating, renaming, and deleting projects.
  - [ ] Write query filters to restrict project resources by user ID.
  - [ ] Implement the collapsible Left Sidebar workspace navigation.
  - [ ] Design folder cards displaying document counts and folder structures.
- [ ] **Dashboard Implementation**
  - [ ] Build the "Recently Read" document carousel displaying reading progress.
  - [ ] Build the grid view for project directory cards.
  - [ ] Implement global search bar UI supporting basic filtering triggers.

---

## Phase 3 – Document Processing

Build the document ingestion system, handling local file uploads, metadata parsing, chunking, and vector indexing.

### Goals
- Implement high-fidelity PDF file parsing.
- Compute character-level semantic chunks and embeddings.
- Populate the vector space for project-isolated searches.

### Deliverables
- PDF upload endpoint integrated with Supabase storage.
- FastAPI BackgroundTask worker executing parser, chunker, and vector upserts.
- Cosine-similarity vector search engine.

### Tasks
- [ ] **PDF Upload Integration**
  - [ ] Create drag-and-drop file upload target zone on the UI.
  - [ ] Add backend file validations for size limits (30MB) and page counts (20 pages).
  - [ ] Integrate backend file saving to the Supabase Storage PDF bucket.
- [ ] **Metadata Extraction**
  - [ ] Configure Python PDF parser to extract metadata (Title, Authors, Pub Year).
  - [ ] Write fallback parser methods for missing PDF metadata attributes.
- [ ] **Chunking Pipeline**
  - [ ] Implement a recursive character text splitter targeting 1,000-character chunks with 200-character overlap.
- [ ] **Embeddings Integration**
  - [ ] Build client wrapper for `text-embedding-3-small` embedding generations.
- [ ] **Vector Storage & pgvector**
  - [ ] Set up the pgvector `embeddings` table linked to documents.
  - [ ] Build HNSW indexing on the database vector column.
  - [ ] Implement semantic retrieval query logic using cosine distance filtered by active project ID.

---

## Phase 4 – AI Features

Implement core single-document RAG chat, inline citation tracking, and automated document summarization templates.

### Goals
- Deliver grounded conversational AI features with zero hallucinations.
- Build citations linking AI responses to PDF page locations.
- Implement quick summarization templates.

### Deliverables
- Provider pattern AI routing engine for vendor-agnostic LLM APIs.
- Interactive split-screen reader interface displaying the PDF alongside RAG chat.
- Streaming chat responses with verified page metadata.

### Tasks
- [ ] **RAG Chat Infrastructure**
  - [ ] Code abstract `BaseProvider` and concrete OpenAI/Gemini wrapper modules.
  - [ ] Implement Server-Sent Events (SSE) stream endpoints in FastAPI.
  - [ ] Design system prompts with strict context-grounding rules.
- [ ] **Citation Tracking & PDF Highlighting**
  - [ ] Implement inline citation parsing (e.g. `[Page 4]`) in the frontend Markdown renderer.
  - [ ] Configure the PDF.js canvas viewer to receive page targets.
  - [ ] Implement scrolling and highlighting actions in the PDF pane upon clicking citation targets.
  - [ ] Build hover states showing source text previews for citations.
- [ ] **Document Summaries**
  - [ ] Build backend prompt templates for structured summaries (Objectives, Methodology, Findings, Conclusions).
  - [ ] Create single-click summary request trigger on the workspace toolbar.
  - [ ] Design structured summary cards on the right-hand panel.

---

## Phase 5 – Research Tools

Build multi-paper synthesis utilities, specifically comparative matrix grids and automated literature review generators.

### Goals
- Support comparative analysis across up to 10 scientific papers.
- Generate structured literature drafts complete with inline bibliographies.

### Deliverables
- Comparison Matrix UI layout and generator endpoint.
- Literature Review split-editor panel and thematic draft compiler.

### Tasks
- [ ] **Paper Comparison Grid**
  - [ ] Implement multi-select checkboxes inside the project file list.
  - [ ] Build the spreadsheet-style Comparison Matrix UI grid.
  - [ ] Create backend prompt generator to build horizontal comparisons against custom criteria dimensions.
  - [ ] Add copy-to-clipboard functionality for Markdown tables.
- [ ] **Literature Review Generation**
  - [ ] Create the Literature Review split-pane view showing draft editor and source checklists.
  - [ ] Implement backend prompt compiler synthesizing multi-document reviews based on user prompts.
  - [ ] Build inline author-year bibliography generator outputting valid reference lists.

---

## Phase 6 – Polish & Deployment

Perform system quality testing, finalize documents, deploy configurations to cloud hosts, and document the final product.

### Goals
- Ensure 98%+ PDF ingestion success rates.
- Polish interface layouts for 1366x768 resolutions and dark mode.
- Build production environments on Vercel and Railway.

### Deliverables
- Deployed frontend client on Vercel.
- Deployed backend services on Railway.
- Comprehensive user documentation and walkthrough video.

### Tasks
- [ ] **Testing & Quality Assurance**
  - [ ] Write integration test cases verifying project token validations.
  - [ ] Run stress tests on PDF parsing for large academic papers.
  - [ ] Verify accessibility compliance: screen reader ARIA tags and focus ring states.
- [ ] **Performance Tuning**
  - [ ] Benchmark backend execution times against NFR specs (under 8s for Q&A, under 30s for Lit Reviews).
  - [ ] Optimize database connection pools via PgBouncer.
- [ ] **Documentation Wrap-up**
  - [ ] Compile developer documentation in `README.md`.
  - [ ] Verify Features and Architecture markdown files.
- [ ] **Production Deployment**
  - [ ] Configure production environments on Vercel (frontend) and Railway (backend).
  - [ ] Apply database migration schema updates on Supabase production.
  - [ ] Configure custom domain routing and SSL certificates.
- [ ] **Demo Video**
  - [ ] Record a video walkthrough showing onboarding, uploads, comparative matrices, and literature synthesis.
