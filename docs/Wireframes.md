# ResearchMind AI — High-Fidelity Wireframes
## Document Version: 1.0.0
## Lead Designer: Senior Product Designer
## Date: July 9, 2026

---

This document provides high-fidelity architectural wireframes, ASCII layouts, and structured layout blueprints for all screens defined in the [UI/UX Specification](file:///c:/Users/anahg/OneDrive/Desktop/Documents/ResearchMind-AI/docs/UI_UX.md).

---

## 1. Landing Page Layout

The landing page features a centered, modern hero section with clean grids showcasing tool benefits.

### 1.1. ASCII Wireframe
```
+----------------------------------------------------------------------------------------------------+
|  Logo: ResearchMind AI                  [Features]   [Pricing]   [Sign In]  [Get Started (Solid)]  |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|                                       Research, synthesized.                                       |
|                                                                                                    |
|            An AI-powered workspace for scientists, engineers, and researchers to read,             |
|                compare, and draft literature reviews. 10x faster, zero hallucinations.              |
|                                                                                                    |
|                      [ Enter email address...             ]  [ Create Free Workspace ]             |
|                                                                                                    |
|                                         (Press Enter)                                              |
|                                                                                                    |
|   +---------------------------------------------------------------------------------------------+  |
|   | [Active Paper: attention_is_all_you_need.pdf]                   | Chat: Claude 3.5 Sonnet   |  |
|   |                                                                 |                           |  |
|   | 1. Introduction                                                 | User: Summarize the model |  |
|   | The dominant sequence transduction models are based on complex  |                           |  |
|   | recurrent or convolutional networks in an encoder-decoder...    | AI: The paper proposes the|  |
|   |                                                                 | Transformer model [p. 3]. |  |
|   +---------------------------------------------------------------------------------------------+  |
|                                                                                                    |
|   PRODUCT CAPABILITIES                                                                             |
|   +--------------------------+  +--------------------------+  +--------------------------+         |
|   | PDF Ingestion            |  | Page-Cited RAG           |  | Synthesis Matrix         |         |
|   | Drag & drop up to 30MB.  |  | Every claim has an       |  | Compare up to 10 papers  |         |
|   | Parses metadata and text |  | interactive citation tag |  | in a structured markdown |         |
|   | directly into workspace. |  | linking back to source.  |  | table.                   |         |
|   +--------------------------+  +--------------------------+  +--------------------------+         |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

### 1.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Landing_Page_Layout
        Header[Header Bar: 64px] --> Brand[Brand Wordmark]
        Header --> NavLinks[Muted Text Links]
        Header --> AuthButtons[CTA Buttons: Outline / Solid]
        
        Hero[Hero Section] --> Title[Display H1: 'Research, synthesized.']
        Hero --> Subtitle[Body Text: Core Value Pitch]
        Hero --> EmailCTA[Email Capture Input Group]
        Hero --> Preview[Mock Interface: PDF Reader Split-View]
        
        Grid[Capabilities Grid: 3-Columns] --> Card1[Card: PDF Ingestion]
        Grid --> Card2[Card: Grounded RAG]
        Grid --> Card3[Card: Comparison Matrix]
    end
```

---

## 2. Authentication Pages

A clean, centered, single-column container (380px wide) set against a solid dark canvas base.

### 2.1. ASCII Wireframe
```
+------------------------------------------------------------+
|                                                            |
|                       ResearchMind AI                      |
|                                                            |
|                  +-----------------------+                 |
|                  | Welcome to library    |                 |
|                  | Enter email to start. |                 |
|                  |                       |                 |
|                  | [ Email address...  ] |                 |
|                  |                       |                 |
|                  | [ Continue (Solid)  ] |                 |
|                  |                       |                 |
|                  | --------- or -------- |                 |
|                  |                       |                 |
|                  | [ G Continue with Google ]              |
|                  +-----------------------+                 |
|                                                            |
+------------------------------------------------------------+
```

### 2.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Auth_Container ["Authentication Page (380px Centered Box)"]
        Logo[Brand Logo Header]
        Card[Form Surface Panel] --> Heading[Title: Welcome back]
        Card --> EmailInput[Form Input: Email Address]
        Card --> MagicButton[Primary Button: Magic Link Auth]
        Card --> Divider[OR text divider]
        Card --> SocialButton[Secondary Button: Google OAuth]
    end
```

---

## 3. Dashboard Layout

The workspace dashboard features a collapsible sidebar and a main content area containing recently read items and user project folders.

### 3.1. ASCII Wireframe
```
+------------------+---------------------------------------------------------------------------------+
| Workspace: Personal | [Search papers, projects... ⌘K                                     ]  [Profile] |
+------------------+---------------------------------------------------------------------------------+
| [+] Upload PDF   |                                                                                 |
|                  |  RECENTLY READ                                                                  |
| PROJECTS         |  +--------------------------+  +--------------------------+  +----------------+ |
| * Deep Learning  |  | Attention Is All You...  |  | Llama 3 Technical Report |  | ResNet Paper   | |
| * Bio-Chemistry  |  | Vaswani et al. • 2017    |  | Meta AI • 2024           |  | He et al. 2015 | |
| * Solid-State    |  | Reading Progress: 75%    |  | Reading Progress: 10%    |  | Completed      | |
|                  |  +--------------------------+  +--------------------------+  +----------------+ |
|                  |                                                                                 |
|                  |  PROJECT DIRECTORIES                                                            |
|                  |  +------------------+  +------------------+  +------------------+               |
|                  |  | Deep Learning    |  | Bio-Chemistry    |  | Solid-State      |               |
|                  |  | [12 papers]      |  | [4 papers]       |  | [8 papers]       |               |
|                  |  +------------------+  +------------------+  +------------------+               |
|                  |                                                                                 |
+------------------+---------------------------------------------------------------------------------+
| [User Email]     |                                                                                 |
+------------------+---------------------------------------------------------------------------------+
```

### 3.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Dashboard_Workspace
        Sidebar[Left Sidebar: 240px] --> WorkspaceSelector[Workspace Dropdown]
        Sidebar --> ActionButton[Upload Button]
        Sidebar --> ProjectList[Project Folder Navigation]
        Sidebar --> UserProfile[User Profile Trigger]
        
        MainContent[Main Dashboard Area] --> GlobalSearch[Search Input: 100% Width]
        MainContent --> RecentSection[Horizontal Cards: Recently Read]
        MainContent --> FolderGrid[Folder Cards: Projects Grid]
    end
```

---

## 4. Project Workspace

The folder list display handles multi-paper selections and presents generated synthesis artifacts.

### 4.1. ASCII Wireframe
```
+------------------+---------------------------------------------------------------------------------+
| Workspace: Personal | Deep Learning / CNN Research                              [Model Selector v] |
+------------------+---------------------------------------------------------------------------------+
| [+] Upload PDF   |  +---------------------------------------------------------------------------+  |
|                  |  | [Select All]  Document Title                   Authors       Year   Status    |  |
| PROJECTS         |  |---------------------------------------------------------------------------|  |
| * Deep Learning  |  | [x] attention_is_all_you_need.pdf  Vaswani et al.  2017   Indexed   |  |
| * Bio-Chemistry  |  | [x] llama3_report.pdf              Meta AI         2024   Indexed   |  |
| * Solid-State    |  | [ ] resnet_cnn_architecture.pdf    He et al.       2015   Indexed   |  |
|                  |  +---------------------------------------------------------------------------+  |
|                  |  Selected: 2 papers                                                             |
|                  |  [ Compare Selected (Solid) ]   [ Generate Review (Outline) ]                   |
|                  |                                                                                 |
|                  |  SAVED SYNTHESES                                                                |
|                  |  +--------------------------+  +--------------------------+                     |
|                  |  | DL Literature Draft v1   |  | DL Architecture Matrix   |                     |
|                  |  | Generated: 2 days ago    |  | Generated: 1 week ago    |                     |
|                  |  +--------------------------+  +--------------------------+                     |
+------------------+---------------------------------------------------------------------------------+
```

### 4.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Project_Workspace_Grid
        Nav[Sidebar Navigation]
        Header[Glass Header Bar: 48px] --> Path[Breadcrumbs: Project Path]
        Header --> Model[Model Selector Dropdown]
        
        WorkspaceContainer[Main Grid Area] --> ListPanel[Document Selection List]
        WorkspaceContainer --> ActionContainer[Pills: Compare / Synthesize CTA]
        WorkspaceContainer --> ArtifactPanel[Grid: Generated Syntheses]
    end
```

---

## 5. PDF Reader & AI Chat Interface (Split Workspace)

This is the primary dual-pane workspace where users interact with literature using the AI copilot.

### 5.1. ASCII Wireframe
```
+----------------------------------------------------------------------------------------------------+
| [Back] Deep Learning / attention_is_all_you_need.pdf                       [Model: Claude 3.5 v]   |
+------------------------------------------------------------------+---------------------------------+
| [Zoom] [Page: 4 / 15]                        [Search PDF]        | AI Copilot Chat                 |
|------------------------------------------------------------------|                                 |
|                                                                  | User: What baseline model did   |
| 3.2 Multi-Head Attention                                         | they compare against?           |
| Multi-head attention allows the model to jointly attend to       |                                 |
| information from different representation subspaces at different  | AI: The authors compared the    |
| positions. With a single attention head, averaging inhibits this.| Transformer model against a     |
|                                                                  | recurrent convolutional model   |
|               +----------------------------------+               | baseline [Page 4, para 2].      |
|               | Ask AI | Add to Review | Copy    |               |                                 |
|               +----------------------------------+               | [Clicking tag centers PDF page] |
|                                                                  |                                 |
| MultiHead(Q, K, V) = Concat(head_1, ..., head_h)W^O              |                                 |
|                                                                  |                                 |
| where head_i = Attention(QW_i^Q, KW_i^K, VW_i^V)                 |                                 |
|                                                                  |                                 |
|------------------------------------------------------------------|---------------------------------|
| Text selection overlay triggers floating prompt options         | [ Enter prompt...             ] |
+------------------------------------------------------------------+---------------------------------+
```

### 5.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Split_Workspace
        Header[Workspace Header Bar]
        Split[Horizontal Flex Container] --> PDFView[PDF Viewer Pane: 55% Width]
        Split --> DividerLine[Dynamic Resize Divider: 1px]
        Split --> ChatView[AI Chat Panel: 45% Width]
        
        PDFView --> Toolbar[PDF Controls Toolbar]
        PDFView --> Canvas[PDF Render Container]
        Canvas --> TextHighlightMenu[Floating Menu Overlay]
        
        ChatView --> Thread[Message Scroll Container]
        Thread --> UserBubble[User Message Bubble]
        Thread --> AIBubble[AI Response with Inline Citations]
        ChatView --> InputZone[Expanding Text Input + Model indicator]
    end
```

---

## 6. Paper Comparison Screen

The comparison grid allows side-by-side analysis of key fields across multiple files.

### 6.1. ASCII Wireframe
```
+----------------------------------------------------------------------------------------------------+
| [Back] Deep Learning / Multi-Paper Comparison Matrix (3 Papers)             [Export Matrix (Menu)] |
+------------------+--------------------------+--------------------------+---------------------------+
| Dimension        | attention_is_all_you...  | llama3_report.pdf        | resnet_cnn_architect...   |
+------------------+--------------------------+--------------------------+---------------------------+
| Primary          | Multi-head attention     | Autoregressive Decoder-  | Deep residual framework   |
| Architecture     | mechanism [Page 3]       | only Transformer         | with shortcut links       |
+------------------+--------------------------+--------------------------+---------------------------+
| Evaluated        | WMT 2014 English-to-     | Human evaluations, MMLU, | ImageNet, COCO 2015       |
| Datasets         | German translation       | GSM8K benchmarks         | classification tests      |
+------------------+--------------------------+--------------------------+---------------------------+
| Primary          | 28.4 BLEU on English-    | State-of-the-art results | 3.57% top-5 error rate    |
| Benchmarks       | to-French [Page 7]       | on LLM tests             | (152-layer) [Page 5]      |
+------------------+--------------------------+--------------------------+---------------------------+
| Core             | High compute cost on     | High alignment overhead, | Diminishing returns on    |
| Limitations      | long sequences           | context scaling cost     | extreme layer scale       |
+------------------+--------------------------+--------------------------+---------------------------+
```

### 6.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Comparison_Layout
        Header[Comparison Header Bar] --> BackButton[Back to Project Button]
        Header --> Title[Dynamic Title: Matrix Count]
        Header --> ExportDropdown[Export Options Button]
        
        GridTable[Spreadsheet-Style Grid Table] --> YAxis[Row Headers: Evaluation Dimensions]
        GridTable --> XAxis[Column Headers: Paper Filenames]
        GridTable --> DataCell[Cell Content: RAG Text + Clickable Citations]
    end
```

---

## 7. Literature Review Screen

The literature review panel pairs the generated draft view with dynamic adjustment settings.

### 7.1. ASCII Wireframe
```
+----------------------------------------------------------------------------------------------------+
| [Back] Deep Learning / Generated Literature Review Draft                    [Export Draft (Menu)]  |
+--------------------------------------------------+-------------------------------------------------+
| LITERATURE REVIEW DRAFT                          | AI DRAFT CONTROLS & REFERENCES                  |
|                                                  |                                                 |
| 1. Introduction to Sequence Processing           | Prompt Input:                                   |
| Sequence modeling has transitioned from recurrent | [ Analyze the transition from RNN to          ] |
| architectures to attention mechanisms. As noted   | [ Attention-based models in Deep Learning...    ] |
| in Vaswani et al. (2017), the elimination of     |                                                 |
| recurrence allows for massive parallelization... | Draft Outline Settings:                         |
|                                                  | [x] 1. Introduction to Sequence Processing      |
| 2. Comparative Methodology                       | [x] 2. Comparative Methodology                  |
| While RNN architectures process tokens           | [x] 3. Computational Benchmark Results          |
| sequentially, the Transformer mechanism...       |                                                 |
|                                                  | Reference Papers:                               |
| References                                       | [x] attention_is_all_you_need.pdf               |
| * Vaswani et al., Attention is all you need, 2017| [x] llama3_report.pdf                           |
|                                                  |                                                 |
|                                                  | [ Regenerate Review (Solid) ]                   |
+--------------------------------------------------+-------------------------------------------------+
```

### 7.2. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Lit_Review_Workspace
        Header[Literature Review Header Bar]
        FlexSplit[Horizontal Flex Container] --> DraftPane[Markdown Draft Render Pane]
        FlexSplit --> ControlPane[AI Control & Settings Side Pane]
        
        DraftPane --> ContentArea[Editor: Typographic Headers & Paragraphs]
        DraftPane --> ReferenceList[Dynamic Bibliography Section]
        
        ControlPane --> PromptConfig[Text Area: Adjustment Prompts]
        ControlPane --> SectionSelectors[Checkbox List: Outline Items]
        ControlPane --> DocumentToggles[Checkbox List: Reference Papers]
        ControlPane --> SubmitAction[Button: Re-run Generator]
    end
```

---

## 8. Settings Page

The workspace settings features a left-aligned navigation panel and toggle switches for configuration.

### 8.1. ASCII Wireframe
```
+----------------------------------------------------------------------------------------------------+
| [Back] Project Settings                                                                            |
+---------------------+------------------------------------------------------------------------------+
| Settings Menu       | Workspace Preferences                                                        |
|                     |                                                                              |
| [ Profile       ]   | Default Workspace LLM:                                                       |
| [ Workspace     ]   | [ Claude 3.5 Sonnet (Standard)                            v ]                |
| [* Model Selection] |                                                                              |
| [ Privacy & Data ]   | Third-Party API Key Options:                                                 |
| [ Billing       ]   | [ Enter OpenAI / Anthropic Key (Optional)...                ]                |
|                     |                                                                              |
|                     | AI Data Opt-Out:                                                             |
|                     | [x] Prevent document text storage for third-party training APIs              |
|                     |                                                                              |
|                     | Context Retrieval Settings:                                                  |
|                     | [x] Return page-level citations for all generated answers                    |
|                     |                                                                              |
|                     | [ Save Changes (Solid) ]                                                     |
+---------------------+------------------------------------------------------------------------------+
```

### 8.3. Mermaid Layout Hierarchy
```mermaid
graph TD
    subgraph Settings_Workspace
        Header[Settings Page Header] --> WorkspaceLink[Back Link]
        FlexContainer[Horizontal Flex Container] --> Navigation[Settings Categories Menu: Left]
        FlexContainer --> Content[Settings Forms Canvas: Right]
        
        Content --> ModelSelect[Form Group: LLM Selector Dropdown]
        Content --> KeyInput[Form Group: Custom API Text Field]
        Content --> OptOutToggles[Checkboxes: Data Opt-out & Citation Switches]
        Content --> SaveTrigger[Primary Button: Save Changes]
    end
```
