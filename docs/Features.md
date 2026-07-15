# Features

This document provides a concise, developer-friendly overview of the capabilities of ResearchMind AI. It organizes the platform's features into logical categories, distinguishing between planned MVP features (marked with checklists) and future enhancements.

## Core Platform
- [ ] **Modern AI-Powered Workspace**: An integrated, AI-driven workspace designed specifically for academic and scientific research.
- [ ] **Project Management Dashboard**: A clean dashboard to organize, search, and manage research folders and papers.
- [ ] **Responsive Web Application**: A highly responsive layout that scales dynamically for laptops, tablets, and mobile devices.
- [ ] **Dark and Light Mode**: Dual-mode visual themes designed to enhance readability and reduce cognitive fatigue.
- [ ] **Secure Cloud Storage**: Secure, isolated cloud-based document storage to protect user libraries and data.

## Authentication
- [ ] **Email & Password Authentication**: Secure registration and login using standard email and password credentials.
- [ ] **Session Persistence**: Persistent user authentication sessions that survive browser page refreshes.

## Project Management
- [ ] **Project Folders**: Create, rename, and delete folder-like projects to organize papers and literature lists.
- [ ] **Isolated Contexts**: Restrict search indexing and AI interactions to the active project folder to prevent context bleeding.

## Document Management
- [ ] **Local PDF Upload**: Upload local PDF files (up to 30MB, maximum 20 pages) via drag-and-drop or file selector.
- [ ] **Metadata Extraction**: Automatically extract paper title, authors, and publication year upon ingestion.
- [ ] **Split-Pane PDF Viewer**: View the active PDF side-by-side with the chat interface in a resizable split screen.

## AI Chat
- [ ] **Single-Paper Q&A**: Ask natural language questions about the active PDF to receive context-grounded answers.
- [ ] **Interactive Page Citations**: Clicking inline citation tags (e.g., `[Page 4]`) scrolls the PDF viewer directly to the source passage.
- [ ] **Multi-Paper Q&A**: Run queries across up to 10 selected papers within the active project folder.

## Summarization
- [ ] **One-Click Summarization**: Generate a structured markdown summary of a selected paper with a single click.
- [ ] **Structured Summary Templates**: Format summaries into standard sections: Research Objectives, Core Methodology, Primary Findings, and Key Conclusions.

## Multi-Paper Comparison
- [ ] **Comparison Matrix Generator**: Extract comparison tables comparing multiple papers across selected dimensions.
- [ ] **Custom Evaluation Criteria**: Specify custom columns (e.g., Datasets, Accuracy, Limitations) for comparison.
- [ ] **Source-Cited Grid Cells**: Populate grid cells with page-cited findings linking directly back to original documents.
- [ ] **Copy to Clipboard**: Quickly copy the generated Markdown comparison table to paste into external editors.

## Literature Review Generation
- [ ] **Thematic Review Generator**: Synthesize a structured literature review draft (500–1,500 words) from selected project papers.
- [ ] **Inline Citation & Bibliography**: Generate formatted inline author-year citations mapped automatically to a reference list.

## Settings
- [ ] **Active Model Selection**: Toggle between standard/fast models and advanced reasoning models via a workspace dropdown.

## Future Features
Post-MVP capabilities planned for future iterations of ResearchMind AI:

### Collaborative & Shared Workspaces
- **Shared Projects**: Multi-user shared project folders with collaborative read/write access.
- **Shared Annotations**: Real-time collaborative PDF highlighting, note-taking, and thread-based comments.

### Ingestion & Third-Party Integrations
- **Reference Manager Sync**: Connect and import libraries directly from Zotero, Mendeley, and BibTeX.
- **Direct Database Ingestion**: Import publications directly from arXiv, PubMed, IEEE Xplore, and Google Scholar.
- **Scanned Document OCR**: Ingest and process low-resolution scanned PDFs using layout-aware OCR models.

### Advanced AI Analysis
- **Interactive Knowledge Graphs**: Generate visual citation maps and semantic keyword networks connecting papers.
- **Visual Snippet Explainer**: Crop figures or tables directly from papers to receive layout-aware AI explanations.
- **Research Gap Engine**: Automatically scan literature for contradictions, limitations, and potential research paths.

### Authoring & Exports
- **Cite-While-Write Editor**: In-app rich text editor with auto-suggesting citation autocomplete.
- **Multi-Format Export**: Export literature reviews and comparison matrices to LaTeX, PDF, and PPTX formats.

### Security & Enterprise
- **SAML/SSO Integration**: Institutional single sign-on authentication and team management.
- **Advanced Audit Logs**: Workspace log tracking for enterprise security and data governance compliance.
