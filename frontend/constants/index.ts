import { 
  FileText, 
  Bot, 
  Columns, 
  BookOpen, 
  Cpu, 
  ShieldCheck,
  Upload,
  Search,
  Sparkles,
  ArrowRightLeft,
  Download
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing', badge: 'Coming Soon' },
];

export const FEATURES = [
  {
    id: 'upload',
    title: 'Upload Papers',
    description: 'Organize academic publications, preprints, and patents into secure research projects.',
    icon: Upload,
    gradient: 'from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30',
  },
  {
    id: 'ai-assistant',
    title: 'AI Research Assistant',
    description: 'Get deep, grounded answers contextually cited back to specific pages and paragraphs.',
    icon: Bot,
    gradient: 'from-purple-500/20 to-indigo-500/20 text-indigo-400 border-indigo-500/30',
  },
  {
    id: 'compare-papers',
    title: 'Compare Papers',
    description: 'Synthesize methodology, parameters, and findings across multiple documents side by side.',
    icon: Columns,
    gradient: 'from-pink-500/20 to-rose-500/20 text-rose-400 border-rose-500/30',
  },
  {
    id: 'lit-reviews',
    title: 'Literature Reviews',
    description: 'Automatically compile drafts of structured literature reviews complete with citations.',
    icon: BookOpen,
    gradient: 'from-amber-500/20 to-orange-500/20 text-orange-400 border-orange-500/30',
  },
  {
    id: 'model-selection',
    title: 'Model Selection',
    description: 'Choose your underlying LLM model for parsing and reasoning based on your performance needs.',
    icon: Cpu,
    gradient: 'from-emerald-500/20 to-teal-500/20 text-teal-400 border-teal-500/30',
  },
  {
    id: 'secure-workspace',
    title: 'Secure Workspace',
    description: 'Isolate sensitive internal datasets and preprints within private enterprise-grade workspace sandboxes.',
    icon: ShieldCheck,
    gradient: 'from-violet-500/20 to-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/30',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Upload',
    description: 'Drag and drop standard research PDFs directly into project directories.',
    icon: Upload,
  },
  {
    step: '02',
    title: 'Understand',
    description: 'Parse documents instantly, extracting structural summaries and key findings.',
    icon: Search,
  },
  {
    step: '03',
    title: 'Compare',
    description: 'Align multiple papers to evaluate dataset, accuracy, and baseline differences.',
    icon: ArrowRightLeft,
  },
  {
    step: '04',
    title: 'Generate',
    description: 'Synthesize literature reviews mapping the intellectual heritage and open gaps.',
    icon: Sparkles,
  },
  {
    step: '05',
    title: 'Export',
    description: 'Download findings in standard markdown, PDF, or publication-ready formats.',
    icon: Download,
  },
];

export const MODELS = [
  { id: 'gemini-flash', name: 'Gemini 3.5 Flash', type: 'Fast & Cost-Efficient' },
  { id: 'gemini-pro', name: 'Gemini 3.5 Pro', type: 'High Reasoning & Long Context' },
  { id: 'claude-sonnet', name: 'Claude 3.5 Sonnet', type: 'Academic Writing & Analysis' },
  { id: 'gpt-4o', name: 'GPT-4o', type: 'General Purpose & Speed' },
];
