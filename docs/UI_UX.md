# ResearchMind AI — UI/UX Specification Document
## Document Version: 1.0.0
## Lead Designer: Senior Product Designer
## Date: July 9, 2026

---

## 1. Overall Design Philosophy

ResearchMind AI’s design philosophy is centered around **"Synthesizing Complexity through Functional Minimalism."** Our interface respects the intellectual focus required for academic and professional research. We intentionally discard decorative elements in favor of clean layouts, structural boundaries, and optimized information density.

To create an environment where researchers can spend hours without cognitive fatigue, the design integrates elements from the industry's leading productivity and AI interfaces:
*   **Notion's Spatial Organization:** Clean document structures, clear hierarchies, and contextual sidebars.
*   **Linear's Speed & Keyboard-Centricity:** High-performance layouts, consistent borders, command menus, and rapid navigation patterns.
*   **Vercel's Aesthetic Precision:** Pure monochrome values, sub-pixel borders, razor-sharp typography, and subtle, intentional shadows.
*   **ChatGPT's Chat Flow:** Natural conversational threads that scroll fluidly, utilizing input zones designed for complex queries.
*   **Cursor IDE's Workspace Density:** Split-panel utilities, side-by-side comparative views, and high-density, context-aware information layouts.
*   **Perplexity & Claude's Editorial Elegance:** Beautiful serif body copy for long-form reading, high-contrast citation callouts, and clean markdown rendering.

The resulting interface feels like a professional, high-grade utility—fast, reliable, and visually quiet.

---

## 2. Color Palette

The color system relies on high-contrast neutrals to maintain readability. Colors are defined in HSL to ensure proportional luminance scaling between light and dark modes. Accents are applied sparingly to draw attention only to functional states, citations, and critical actions.

### 2.1. Light Mode Palette
*   **Canvas Base:** `hsl(0, 0%, 99%)` (Pure off-white for main screens)
*   **Panel Surface:** `hsl(0, 0%, 97%)` (Subtle grey for sidebars, cards, and containers)
*   **Border / Divider:** `hsl(0, 0%, 90%)` (Sharp 1px separators)
*   **Text Primary:** `hsl(0, 0%, 9%)` (High-contrast charcoal black for body and headers)
*   **Text Secondary:** `hsl(0, 0%, 40%)` (Muted grey for metadata, labels, and helper text)
*   **Accent Primary:** `hsl(255, 65%, 45%)` (Deep Indigo for primary actions and citations)
*   **Accent Hover:** `hsl(255, 65%, 40%)` (Slightly darker indigo)
*   **Accent Soft:** `hsl(255, 80%, 96%)` (Translucent lavender for highlighted regions and selections)
*   **Feedback Error:** `hsl(0, 84%, 44%)` (Crimson red for errors)
*   **Feedback Success:** `hsl(142, 70%, 29%)` (Forest green for success validation)

### 2.2. Dark Mode Palette
*   **Canvas Base:** `hsl(0, 0%, 6%)` (Deep charcoal obsidian background)
*   **Panel Surface:** `hsl(0, 0%, 9%)` (Slightly lighter surface for sidebars and workspace cards)
*   **Border / Divider:** `hsl(0, 0%, 15%)` (Subtle dark divider lines)
*   **Text Primary:** `hsl(0, 0%, 94%)` (Soft white to reduce glare)
*   **Text Secondary:** `hsl(0, 0%, 60%)` (Muted grey for metadata and secondary labels)
*   **Accent Primary:** `hsl(250, 95%, 68%)` (Vibrant electric indigo for UI focus and clickable links)
*   **Accent Hover:** `hsl(250, 95%, 75%)` (Lighter indigo)
*   **Accent Soft:** `hsl(250, 50%, 12%)` (Deep violet-tinted black for selection backdrops)
*   **Feedback Error:** `hsl(0, 84%, 60%)` (Coral red)
*   **Feedback Success:** `hsl(142, 70%, 45%)` (Bright emerald green)

---

## 3. Typography

To support both navigational speed and long-form comprehension, ResearchMind AI uses a dual-font typography scale.

### 3.1. Typefaces
*   **UI Elements, Metadata, & Code:** **Geist Sans & Geist Mono** (or *Inter* / *SF Pro* fallback). A clean, geometric sans-serif optimized for small-text readability, UI controls, and tabular data comparison.
*   **Research Papers & Summaries:** **Charter** (or *Lora* / *Merriweather* fallback). A premium, modern serif font optimized for long-form reading, minimizing eye strain during multi-hour analysis sessions.

### 3.2. Hierarchy Scale

| Token Name | Font Family | Size (px/rem) | Line Height | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-1` | Geist Sans | 32px / 2.0rem | 1.2 | 600 (Semi-Bold) | Landing hero titles |
| `h-1` | Geist Sans | 24px / 1.5rem | 1.3 | 600 (Semi-Bold) | Document headers, Auth pages |
| `h-2` | Geist Sans | 18px / 1.125rem | 1.4 | 500 (Medium) | Panel titles, Workspace folders |
| `body-ui` | Geist Sans | 14px / 0.875rem | 1.5 | 400 (Regular) | Sidebar items, form inputs, buttons |
| `body-read` | Charter (Serif)| 16px / 1.0rem | 1.6 | 400 (Regular) | PDF text blocks, AI summaries, drafts |
| `meta-small`| Geist Sans | 12px / 0.75rem | 1.4 | 400 (Regular) | Citations, DOI numbers, timestamps |
| `code-mono` | Geist Mono | 13px / 0.8125rem | 1.5 | 500 (Medium) | Mathematical formulas, LaTeX |

---

## 4. Icon Style

We standardize on a single line-art icon package (**Lucide Icons**).
*   **Stroke Weight:** 1.5px (fixed across all sizes) to ensure visual coherence.
*   **Bounding Box:** Standardized at 20px for controls, and 16px for inline text icons.
*   **Style Rules:** Sharp vertices, geometric curves, and open shapes. Filled icons are *never* used unless indicating an active state (e.g., a bookmarked document or active toggle).
*   **Aesthetic Integration:** Icons must always maintain a margin of 6px to 8px from text labels, aligning vertically to the text baseline.

---

## 5. Spacing System

Our spacing system utilizes a strict **4px-base grid** to establish consistent layout density across viewports.

*   **`space-1` (4px):** Micro gaps (checkbox-to-label, badge inner padding).
*   **`space-2` (8px):** Small details (button internal padding, input field padding, list items).
*   **`space-3` (12px):** Standard controls (card inner padding, sidebar icon lists).
*   **`space-4` (16px):** Layout gaps (space between cards, navigation bar padding).
*   **`space-6` (24px):** Section gaps (workspace pane margins, modal padding).
*   **`space-8` (32px):** Layout structural padding (landing page margins, hero offsets).

---

## 6. Component Design Guidelines

To maintain a premium, tactile feel, UI elements behave consistently across all panels.

*   **Borders:** Fixed at `1px` with a flat divider color. Double-borders or heavy frames are forbidden.
*   **Border Radius:** 
    *   `4px` for small indicators (tags, badges, inline labels).
    *   `6px` for standard UI controls (buttons, input fields, select dropdowns).
    *   `8px` for dashboard cards, sidebar segments, and panels.
    *   `12px` for dialog boxes and modal window overlays.
*   **Shadows:**
    *   *Default states* have no shadow or a sub-pixel border.
    *   *Dropdowns and Modals* utilize a soft, ambient shadow to indicate depth: `0px 10px 30px -10px rgba(0, 0, 0, 0.15)`.
*   **Glassmorphism (Used Sparingly):** Restricted exclusively to fixed top headers and floating panels (e.g., a floating search bar or active page header). Apply `backdrop-filter: blur(12px)` combined with a transparent canvas overlay `rgba(255, 255, 255, 0.8)` (light) or `rgba(10, 10, 10, 0.75)` (dark).

---

## 7. Navigation Design

Navigation is designed for instant access to files and projects, maximizing active workspace space.

```mermaid
graph TD
    A[Global Top Navigation] --> B[Breadcrumbs Path]
    A --> C[Model Selector Dropdown]
    A --> D[User Profile Menu]
    E[Collapsible Left Sidebar] --> F[Library & Upload Target]
    E --> G[Projects / Folders List]
    E --> H[Global Settings Toggle]
```

### 7.1. Collapsible Left Sidebar
*   **Default State:** Expanded width of 240px.
*   **Collapsed State:** Collapses completely into a 0px drawer, leaving only a subtle `16px` hover zone or a persistent overlay trigger (`Menu` icon in the top left).
*   **Top Section:**
    *   *Workspace Selector:* Displays active team or personal library with an edit icon.
    *   *New Upload Button:* Large, low-contrast solid button: "Upload PDF" with a `Plus` icon.
*   **Middle Section (Folders & Projects):**
    *   Vertical list of user projects (e.g., "Deep Learning", "Quantum Computing") with customizable colors.
    *   Interactive folders display item counts (e.g., `12 papers`) on hover.
*   **Bottom Section:**
    *   *Settings Trigger:* Minimal list item with user email and avatar.
    *   *Collapse Trigger:* Minimal chevron button to hide the sidebar.

### 7.2. Global Top Header
*   **Height:** Fixed at 48px. Uses a glassmorphic background to float over scrolling content.
*   **Left Alignment:** Breadcrumbs representing the active project path (e.g., `My Library / Computer Vision / CNN Paper`). Clicking any breadcrumb segments acts as a folder link.
*   **Center Alignment:** The **Model Selector Dropdown**. A pill-shaped selector displaying the active LLM (e.g., `Claude 3.5 Sonnet` or `GPT-4o`).
*   **Right Alignment:** Help icon, keyboard shortcuts indicator (`⌘K`), and user status badge.

---

## 8. Landing Page Layout

The landing page targets researchers looking for immediate productivity gains. It utilizes a single-column, typography-focused layout.

### 8.1. Header Bar
*   **Layout:** 1200px max-width container, fixed at 64px height.
*   **Brand Logo:** Geometric minimal wordmark ("ResearchMind AI" in Geist Sans semi-bold).
*   **Action Button:** Muted outline button "Sign In" and a high-contrast primary button "Get Started".

### 8.2. Hero Section
*   **Copy:** Centralized display header: "Research, synthesized." in `display-1` sizing.
*   **Subheading:** "An AI-powered workspace for scientists, engineers, and researchers to read, compare, and draft literature reviews. 10x faster, zero hallucinations."
*   **Primary CTA:** Centered email capture input field with an attached "Create Free Workspace" button.
*   **Visual Preview:** A high-fidelity, interactive mock preview of the split-pane workspace showing a research PDF on the left and structured chat references on the right.

### 8.3. Product Capabilities Grid
*   **Layout:** 3x2 grid displaying features: PDF Ingestion, Page-Cited RAG, Multi-Paper Matrices, and Automated Review Drafts.
*   **Aesthetic:** Clean border cards without heavy icons. Focus on showing real UI text snippets instead of abstract graphics.

---

## 9. Authentication Pages

Auth pages follow a clean, centered box layout (380px width) set against a solid dark canvas base.

```
+------------------------------------------+
|             ResearchMind AI              |
|                                          |
|            Welcome to your library       |
|      Enter your email to get started.    |
|                                          |
|  [ Email address                       ] |
|                                          |
|  [ Continue with Magic Link            ] |
|                                          |
|  ------------------ or ----------------- |
|                                          |
|  [ Continue with Google                ] |
+------------------------------------------+
```

### 9.1. Interactive States
*   **Login Input:** Autofocused on load. Displays a 1.5px indigo border when active.
*   **Magic Link Transition:** Upon clicking "Continue", the box content slides horizontally out to the left, and a "Check your email" confirmation slides in from the right.

---

## 10. Dashboard Layout

The dashboard is the central terminal for managing projects and accessing recently read literature.

### 10.1. Top Activity Bar
*   A search box spanning 100% width with inline filtering by date, tag, or author. Triggered instantly with `⌘K`.

### 10.2. "Recently Read" Carousel
*   Horizontal grid of cards showing the 3 most recently opened papers.
*   **Card Design:** Shows a mini thumbnail of the PDF’s first page, the paper title in a bold serif typeface, publication metadata, and a progress bar showing reading progress.

### 10.3. Project Directories Grid
*   Folders represented as large rectangular cards. Double-clicking enters the workspace.
*   **Visual Details:** Hovering over a project card displays quick actions: *Share Project*, *Export Library*, and *Rename Folder*.

---

## 11. Project Workspace

The main workspace handles the core actions within a specific project folder.

### 11.1. Left Panel (File Library)
*   **Width:** 320px width, vertical scrolling.
*   **Top Bar:** Action buttons: `Upload PDF` and `Select Multiple` (for multi-paper comparison).
*   **File List:** Standard list of documents in the project. Each list item displays:
    *   Document title and authors.
    *   Publication year badge.
    *   Checkbox (visible on hover, or permanently visible when "Select Multiple" is active).

### 11.2. Right Panel (Project Activity)
*   Displays a list of saved chats, literature review drafts, and comparative matrices generated within this project.

---

## 12. PDF Reader Interface

This interface utilizes a dual-pane, split-screen layout designed to support active reading alongside AI synthesis.

```
+------------------------+------------------------+
|                        |                        |
|       PDF VIEWER       |        AI CHAT &       |
|                        |       WORKSPACE        |
|                        |                        |
|   (Interactive PDF)    |     (Conversational    |
|                        |      RAG interface)    |
|                        |                        |
|                        |                        |
+------------------------+------------------------+
```

### 12.1. Left Pane (PDF Viewport)
*   **Width:** 55% of workspace width. Supports resizable divider dragging.
*   **Controls:** Sticky top toolbar with page selector, zoom tools, search bar, and highlight tools.
*   **Text Interaction:**
    *   Double-clicking or highlighting text triggers an overlay menu: `Ask AI`, `Add to Review`, or `Copy Citation`.

### 12.2. Resizable Split-Divider
*   A 1px vertical divider line.
*   **Interactions:** Hovering over the divider displays a cursor resize handle. Dragging adjusts the width ratio of the PDF and AI Chat interfaces dynamically.

---

## 13. AI Chat Interface

The right-hand side of the split-pane hosts the conversational RAG engine.

### 13.1. Message Thread
*   **User Message:** Placed against a clean, flat surface to differentiate from the AI response. Text is rendered in sans-serif UI typography.
*   **AI Message:** Renders using the editorial serif font (`body-read`) for enhanced readability. Supports full markdown rendering, including bullet points, numbered lists, math notation (rendered via LaTeX formulas), and bold terms.
*   **Citations:** Citations within AI responses are rendered as distinct, interactive inline labels: `[p. 4, para 3]`.
    *   **Hover state:** Displays a popup card showing the exact sentence cited from the PDF.
    *   **Click state:** Instantly centers the PDF viewer on that exact page and sentence, highlighting it in yellow.

### 13.2. Query Bar (Input Zone)
*   **Design:** Located at the bottom of the chat panel. A text area that expands up to 4 lines before scrolling.
*   **Controls:** Left side contains a Model Selector button; right side contains a dynamic "Send" button that changes state when processing.

---

## 14. Paper Comparison Screen

Activated when a user selects multiple papers (2 to 10) in the workspace and clicks the "Compare Papers" button.

### 14.1. Comparison Matrix Layout
*   A spreadsheet-style grid.
    *   **Y-Axis (Rows):** Document titles with author details.
    *   **X-Axis (Columns):** Customizable evaluation criteria (e.g., *Methodology*, *Key Results*, *Datasets*, *Limitations*).
*   **Cell Content:** Renders detailed summaries matching the column category, with inline citation links mapping back to the source PDFs.

### 14.2. Workspace Action Controls
*   **Column Manager:** Button to add/remove comparison fields.
*   **Export Bar:** Sticky top right banner: "Export Matrix" with options for `Markdown Table`, `CSV`, or `Copy to Clipboard`.

---

## 15. Literature Review Screen

A dedicated view for generating and reviewing synthesized literature reviews.

### 15.1. Split Editor Layout
*   **Left Half (Review Draft Preview):** A distraction-free markdown reader. Renders synthesized headers, themed paragraphs, and bibliographies using Charter serif font.
*   **Right Half (AI Draft Controls):**
    *   **Prompt Configuration:** Settings to adjust the draft tone, word count length, and outline.
    *   **Reference List:** Vertical list of papers selected for synthesis. Checked items indicate active reference sources.

### 15.2. Action Toolbar
*   Sticky footer with `Regenerate Draft`, `Edit Outline`, and `Export Document` triggers.

---

## 16. Settings Page

Settings utilize a classic left-menu design split into general configurations.

```
+------------------------------------------+
|  Settings                                |
|  [ Profile   ]   Profile Configuration   |
|  [ Workspace ]   Workspace Name          |
|  [ Models    ]   API & Model Defaults    |
|  [ Account   ]   Delete Library          |
+------------------------------------------+
```

### 16.1. Model Settings
*   Enables users to manage default LLM configurations for different workspace actions.
*   Contains toggle controls to opt out of data storage and training protocols.

---

## 17. Mobile Responsiveness Strategy

Since research workflows require wide split-screen views, mobile screens are optimized for reading, reviewing, and checking files.

### 17.1. Viewport Adaptation Table

| Component | Desktop (>1024px) | Tablet (768px - 1023px) | Mobile (<767px) |
| :--- | :--- | :--- | :--- |
| **Workspace** | Dual-pane split-screen. | Horizontal stack; swipe divider. | Single active tab view. |
| **Left Sidebar**| Persistent / Collapsible. | Hidden by default; trigger overlay. | Hidden slide-out drawer. |
| **Comparison**| Grid matrix layout. | Scrollable grid layout. | Tabular card list per paper. |

### 17.2. Mobile Workspace Tabs
*   A persistent bottom navigation bar on mobile switches viewports:
    *   `Tab 1: PDF Viewer` (Hides Chat)
    *   `Tab 2: AI Chat` (Hides PDF)

---

## 18. Dark Mode Design

Dark mode is designed to optimize reading comfort during long nights of research.

*   **Glare Reduction:** Backgrounds use deep charcoal tones (`hsl(0, 0%, 6%)`) rather than pure pitch black to minimize contrast fatigue with white PDF content.
*   **PDF Inversion Option:** A toggle bar on the PDF reader allows users to invert PDF colors (white pages with black text become dark grey pages with light grey text) for a consistent dark mode experience.
*   **Borders & Gradients:** Borders scale down from light mode grey to a dark, semi-transparent grey (`hsl(0, 0%, 15%)`) to remain subtle.

---

## 19. Loading States

To maintain a responsive feel, the interface uses skeleton screens instead of spinner graphics.

### 19.1. PDF Document Parsing
*   **Skeleton Design:** A placeholder layout displaying a blurred outline of a PDF page with animated left-to-right light gradients indicating active text parsing.

### 19.2. Chat Response Wave
*   **Skeleton Design:** While the RAG query is running, a wave of three subtle, pulsing grey horizontal lines indicates that the system is generating the answer.

---

## 20. Empty States

Empty states use clear typography and actionable steps to help users get started.

### 20.1. Library Empty State
*   **Layout:** Centered in the middle panel.
*   **Visual:** A dashed outline box with an upload icon.
*   **Instruction:** "No research papers added to this project yet."
*   **Call-to-Action:** Centered outline button: "Drag a PDF here or click to browse".

### 20.2. Chat Empty State
*   **Layout:** Inside the chat sidebar before any user input.
*   **Instruction:** "Ask a question about this paper or select a template query below."
*   **Template Cards:** 3 small cards with pre-filled prompts (e.g., "Summarize experimental parameters", "Explain mathematical baseline").

---

## 21. Error States

Errors prioritize clarity, diagnostic explanation, and easy recovery paths.

### 21.1. PDF Upload Failure
*   **Visual:** A red banner overlay appearing at the top of the file list: `File exceeds 30MB limit.`
*   **Recovery:** A close button on the right to dismiss the alert, and an outline link to "View details".

### 21.2. Chat Hallucination Block
*   **Visual:** A warning box inline with the message feed: `No verifiable source matches this query in the library.`
*   **Recovery:** A suggest query button: "Try asking a broader question about the methodology."

---

## 22. Micro-interactions

Micro-interactions provide immediate feedback for user inputs, making the UI feel responsive and premium.

### 22.1. File Drop Zones
*   Dragging a PDF file over the browser window triggers a semi-transparent indigo border glow (`hsl(255, 65%, 45%)`) over the drop zone.
*   The upload cursor changes to show a file plus badge overlay.

### 22.2. Citation Hover Cards
*   Hovering over an inline citation (`[Page 4]`) shows a popover card containing a snippet of the source text. The popover fades in with a 150ms delay to prevent visual clutter during reading.

---

## 23. Animations

Animations use natural easing functions to make transitions feel fast and smooth.

*   **Easing Curve:** Custom cubic-bezier spring easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
*   **Sidebar Drawer Transition:** Sliding panel uses 250ms duration with spring physics.
*   **Message Entry Animation:** Chat messages slide up 8px while fading in over 180ms.
*   **Modal Dialogs:** Zoom in from 95% scale to 100% over 150ms.

---

## 24. Accessibility Guidelines

ResearchMind AI commits to providing an accessible interface for all researchers.

*   **Keyboard Navigation:** All actions (tab navigation, file selection, model changes, chat queries) can be executed using keyboard shortcuts. Pressing `⌘K` opens a global command command palette.
*   **Focus Ring Indicator:** Active elements display a 2px outline focus ring with a 2px gap offset.
*   **Color Contrast:** All text configurations maintain a minimum contrast ratio of 4.5:1 against their backgrounds, complying with WCAG 2.1 Level AA specifications.
*   **ARIA Roles:** Screen readers receive structured label tags for interactive areas (e.g., `aria-expanded` status on sidebars, `aria-live` regions for streaming chat text).

---

## 25. Design System

Below is a reference guide for key reusable UI elements.

### 25.1. Primary Button
```
+------------------------------------+
|  [Icon]  Label Text                |
+------------------------------------+
* Normal: Solid background (Light: Black, Dark: Off-white). White text.
* Hover: 80% background opacity.
* Focus: 2px indigo outline ring.
```

### 25.2. Secondary Outline Button
```
+------------------------------------+
|  [Icon]  Label Text                |
+------------------------------------+
* Normal: Transparent background, 1px border.
* Hover: Light grey background fill.
```

### 25.3. Text Input Field
```
+------------------------------------+
|  Label Text                        |
|  [ [Icon]  Placeholder text     ]  |
+------------------------------------+
* Border normal: 1px light grey.
* Border active: 1.5px indigo.
```

### 25.4. Document List Card
```
+-------------------------------------------------------------+
| [ ] [PDF Icon]  Title of the Research Paper                 |
|     Authors: J. Smith, A. Thorne • Pub Year: 2025           |
+-------------------------------------------------------------+
* Hover: Background turns hsl(0, 0%, 95%). Checkbox becomes visible.
```

### 25.5. AI Message Bubble
```
+-------------------------------------------------------------+
| ResearchMind AI (Claude 3.5 Sonnet)                         |
| The authors implement a convolutional baseline [Page 4]...   |
+-------------------------------------------------------------+
* Text: Charter Serif.
* Backing: Transparent background, borderless.
```
