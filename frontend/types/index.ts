export interface User {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Paper {
  id: string;
  projectId: string;
  title: string;
  authors: string[];
  year?: number;
  journal?: string;
  abstract?: string;
  pdfUrl?: string;
  pageCount?: number;
  fileSize?: number;
  status: 'processing' | 'indexed' | 'failed';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  paperId?: string; // If undefined, this is a multi-paper chat within the project
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  createdAt: string;
}

export interface Citation {
  paperId: string;
  paperTitle: string;
  pageNumber: number;
  textSnippet?: string;
}

export type LLMModel = 'gemini-flash' | 'gemini-pro' | 'claude-sonnet' | 'gpt-4o';

export interface Document {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  original_filename: string;
  storage_path: string;
  file_size: number;
  mime_type: string;
  uploaded_at: string;
}
