'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowLeft, 
  UploadCloud, 
  Database, 
  ChevronDown, 
  Cpu, 
  Lock, 
  AlertCircle,
  FileText,
  MessageSquare,
  Trash2,
  Calendar,
  FolderOpen,
  X,
  FileIcon
} from 'lucide-react';
import { MODELS } from '@/constants';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';
import { projectService } from '@/lib/projectService';
import { documentService } from '@/lib/documentService';
import { Project, Document } from '@/types';
import PDFViewer from '@/components/workspace/PDFViewer';
import PDFError from '@/components/workspace/PDFError';
import { extractTextFromPdf } from '@/lib/processing/pdfExtractor';
import { cleanPages } from '@/lib/processing/textCleaner';
import { generateChunks } from '@/lib/processing/chunkGenerator';
import { insertDocumentChunks } from '@/lib/processing/chunkRepository';

// Subcomponent: Document Delete Confirmation Modal
interface ConfirmDocDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  documentTitle: string;
}

const ConfirmDocDeleteModal: React.FC<ConfirmDocDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  documentTitle,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setIsDeleting(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await onConfirm();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to delete document. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <Card className="relative w-full max-w-md border-zinc-800 bg-zinc-950 p-6 z-10 overflow-hidden shadow-2xl shadow-black/80" glow>
        <div className="absolute top-0 right-1/4 h-24 w-24 rounded-full bg-rose-600/5 blur-[30px] pointer-events-none" />
        
        <div className="flex items-start justify-between border-b border-zinc-900 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
              <AlertCircle className="h-5 w-5 text-rose-400" />
            </span>
            <div>
              <h2 className="text-base font-bold text-white">Delete Document</h2>
              <p className="text-[10px] text-zinc-550 mt-0.5">Remove from storage and list</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          {error && (
            <div className="p-3 text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              {error}
            </div>
          )}

          <p className="text-xs text-zinc-400 leading-relaxed">
            Are you sure you want to delete <strong className="text-zinc-200">"{documentTitle}"</strong>? This will permanently delete the file from database indexing and storage.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isDeleting} size="sm">
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleConfirm}
              disabled={isDeleting}
              size="sm"
              className="bg-rose-600 hover:bg-rose-500 border-rose-500/20 min-w-[100px]"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Main Workspace Component Page
export default function WorkspacePage() {
  return (
    <ProtectedRoute>
      <WorkspaceContent />
    </ProtectedRoute>
  );
}

function WorkspaceContent() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const toast = useToast();

  const projectId = params?.projectId as string;

  // State Management
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingDocs, setLoadingDocs] = useState(true);

  // PDF Viewer states
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [selectedPdfUrl, setSelectedPdfUrl] = useState<string | null>(null);
  const [loadingPdfUrl, setLoadingPdfUrl] = useState(false);

  // Model Selection Dropdown
  const [selectedModel, setSelectedModel] = useState('gemini-flash');
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const activeModel = MODELS.find(m => m.id === selectedModel) || MODELS[0];

  // Upload Management
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [processingStep, setProcessingStep] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Deletion Modal
  const [docToDelete, setDocToDelete] = useState<Document | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Active Synthesis Canvas Tab Placeholder
  const [activeCanvasTab, setActiveCanvasTab] = useState<'chat' | 'review' | 'matrix'>('chat');

  // Load User Projects and check authorization
  const loadWorkspaceData = useCallback(async () => {
    if (!user?.id || !projectId) return;
    setLoading(true);
    try {
      // Fetch all projects of the user
      const projectsList = await projectService.fetchProjects(user.id);
      setAllProjects(projectsList);

      // Verify ownership by finding the project in the returned list
      const matchedProject = projectsList.find(p => p.id === projectId);
      if (matchedProject) {
        setCurrentProject(matchedProject);
        // Load documents for this authorized project
        loadDocuments();
      } else {
        setCurrentProject(null);
      }
    } catch (err: any) {
      toast.error('Failed to load project details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user?.id, projectId, toast]);

  // Load Documents associated with project
  const loadDocuments = useCallback(async () => {
    if (!user?.id || !projectId) return;
    setLoadingDocs(true);
    try {
      const docs = await documentService.fetchDocuments(projectId, user.id);
      setDocuments(docs);
    } catch (err: any) {
      toast.error('Failed to load indexed papers.');
    } finally {
      setLoadingDocs(false);
    }
  }, [user?.id, projectId, toast]);

  useEffect(() => {
    if (user?.id && projectId) {
      loadWorkspaceData();
    }
  }, [user?.id, projectId, loadWorkspaceData]);

  // Fetch signed url for selected PDF
  const handleSelectDocument = async (doc: Document) => {
    if (selectedDocument?.id === doc.id) {
      return;
    }
    setSelectedDocument(doc);
    setLoadingPdfUrl(true);
    setSelectedPdfUrl(null); // Clear previous first
    try {
      const url = await documentService.getSignedUrl(doc.storage_path);
      setSelectedPdfUrl(url);
    } catch (err: any) {
      toast.error('Failed to retrieve secure viewing link.');
      setSelectedDocument(null);
    } finally {
      setLoadingPdfUrl(false);
    }
  };

  // Handle Drag & Drop / Selection validation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      validateAndPrepareFile(file);
    }
  };

  const validateAndPrepareFile = (file: File) => {
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are accepted.');
      return;
    }
    const maxBytes = 25 * 1024 * 1024; // 25 MB
    if (file.size > maxBytes) {
      toast.error('File size exceeds the 25 MB limit.');
      return;
    }
    setSelectedFile(file);
    // Pre-populate upload title with file name minus extension
    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    setUploadTitle(baseName);
  };

  // Drag over handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndPrepareFile(file);
    }
  };

  // Perform PDF Upload
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !user?.id || !projectId) return;

    setIsUploading(true);
    setProcessingStep('Uploading');
    setUploadProgress(10);

    let createdDoc: Document | null = null;

    try {
      // 1. Upload file and insert metadata
      createdDoc = await documentService.uploadDocument(
        projectId,
        user.id,
        selectedFile,
        uploadTitle,
        (progress) => {
          // Scale upload progress from 10% to 40%
          const scaled = 10 + (progress * 30) / 100;
          setUploadProgress(Math.round(scaled));
        }
      );

      // 2. Extract Text
      setProcessingStep('Extracting Text');
      setUploadProgress(40);
      const extractedPages = await extractTextFromPdf(selectedFile, (current, total) => {
        const pct = 40 + Math.round((current / total) * 30);
        setUploadProgress(pct);
      });

      // 3. Clean Text
      setProcessingStep('Cleaning Text');
      setUploadProgress(73);
      const cleanedPages = cleanPages(extractedPages);
      setUploadProgress(80);

      // 4. Generate Chunks
      setProcessingStep('Generating Chunks');
      setUploadProgress(83);
      const chunks = generateChunks(cleanedPages);
      setUploadProgress(90);

      // 5. Save Chunks
      setProcessingStep('Saving Chunks');
      setUploadProgress(93);
      await insertDocumentChunks(createdDoc.id, chunks);
      setUploadProgress(98);

      // 6. Completed
      setProcessingStep('Completed');
      setUploadProgress(100);

      // Wait briefly for user visual feedback before finishing
      await new Promise((resolve) => setTimeout(resolve, 600));

      setDocuments(prev => [createdDoc!, ...prev]);
      toast.success('Paper uploaded and processed successfully!');
      
      // Auto-load in viewer on successful upload
      handleSelectDocument(createdDoc);

      // Reset upload state
      setSelectedFile(null);
      setUploadTitle('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      console.error('Error during document processing pipeline:', err);
      
      // Rollback: if document was successfully inserted, clean up database and storage
      if (createdDoc) {
        try {
          await documentService.deleteDocument(createdDoc.id, createdDoc.storage_path, user.id);
        } catch (cleanupErr) {
          console.error('Failed to clean up uploaded document after pipeline error:', cleanupErr);
        }
      }
      
      toast.error(err.message || 'Failed to process PDF.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      setProcessingStep(null);
    }
  };

  // Perform PDF Delete
  const handleConfirmDelete = async () => {
    if (!docToDelete || !user?.id) return;
    try {
      await documentService.deleteDocument(docToDelete.id, docToDelete.storage_path, user.id);
      
      // Clear viewer selection if deleted doc was active
      if (selectedDocument?.id === docToDelete.id) {
        setSelectedDocument(null);
        setSelectedPdfUrl(null);
      }
      
      setDocuments(prev => prev.filter(d => d.id !== docToDelete.id));
      toast.success('Document deleted successfully.');
    } catch (err: any) {
      toast.error('Failed to delete document.');
      throw err;
    }
  };

  // Helper: Format file size to human readable
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  // Helper: Format Date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="flex h-screen bg-black items-center justify-center">
        <div className="text-center space-y-4">
          <div className="h-10 w-10 rounded-full border-t-2 border-indigo-500 animate-spin mx-auto" />
          <p className="text-zinc-550 text-xs font-semibold uppercase tracking-widest animate-pulse">Loading Workspace...</p>
        </div>
      </div>
    );
  }

  // Security Verification Screen (No matched project owned by user)
  if (!currentProject) {
    return (
      <div className="flex h-screen bg-black items-center justify-center p-4">
        <Card className="max-w-md w-full border-zinc-900 bg-zinc-950 text-center p-8" glow>
          <div className="h-14 w-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mx-auto mb-5">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Workspace Unauthorized</h2>
          <p className="text-xs text-zinc-400 leading-relaxed mb-6">
            You do not have permission to view this project folder, or it does not exist. Please return to your Dashboard to view your active workspace folders.
          </p>
          <Link href="/dashboard" className="w-full inline-block">
            <Button variant="primary" fullWidth size="md">
              Return to Dashboard
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Shared Upload Form JSX
  const renderUploadForm = () => (
    <Card className="border-zinc-900 bg-zinc-950/40 p-5 space-y-4">
      {/* Drag and Drop Container */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`
          border border-dashed rounded-xl p-6 text-center cursor-pointer transition-all
          ${selectedFile 
            ? 'border-indigo-500/40 bg-indigo-500/5' 
            : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/10 hover:bg-zinc-900/20'
          }
          ${isUploading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf"
          className="hidden"
          disabled={isUploading}
        />

        <UploadCloud className={`h-8 w-8 mx-auto mb-2.5 transition-colors ${selectedFile ? 'text-indigo-400' : 'text-zinc-500'}`} />
        
        {selectedFile ? (
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-zinc-200 truncate max-w-[200px] mx-auto">
              {selectedFile.name}
            </span>
            <span className="block text-[10px] text-zinc-555">
              {formatFileSize(selectedFile.size)}
            </span>
          </div>
        ) : (
          <div>
            <span className="block text-xs font-semibold text-zinc-300">
              Select or drop PDF
            </span>
            <span className="block text-[9px] text-zinc-500 mt-1">
              Accepts PDFs up to 25 MB
            </span>
          </div>
        )}
      </div>

      {/* Upload Title Form */}
      {selectedFile && (
        <form onSubmit={handleUploadSubmit} className="space-y-3.5 animate-in fade-in duration-200" onClick={(e) => e.stopPropagation()}>
          <div className="space-y-1">
            <label htmlFor="upload-title" className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
              Document Title
            </label>
            <input
              id="upload-title"
              type="text"
              required
              disabled={isUploading}
              value={uploadTitle}
              onChange={(e) => setUploadTitle(e.target.value)}
              className="w-full text-xs bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Progress Bar */}
          {isUploading && uploadProgress > 0 && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-semibold text-zinc-500 uppercase">
                <span>{processingStep || 'Processing File'}</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              fullWidth
              disabled={isUploading}
              onClick={() => {
                setSelectedFile(null);
                setUploadTitle('');
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              fullWidth
              disabled={isUploading || !uploadTitle.trim()}
            >
              {isUploading ? (processingStep ? `${processingStep}...` : 'Processing...') : 'Upload & Index'}
            </Button>
          </div>
        </form>
      )}
    </Card>
  );

  // Shared Documents List JSX
  const renderDocumentsList = () => {
    if (loadingDocs) {
      return (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-zinc-900 bg-zinc-950/20 p-4 animate-pulse flex items-center justify-between">
              <div className="flex items-center gap-3 w-2/3">
                <div className="h-9 w-9 rounded bg-zinc-900" />
                <div className="space-y-2 flex-1">
                  <div className="h-3.5 bg-zinc-900 rounded w-3/4" />
                  <div className="h-2.5 bg-zinc-900/60 rounded w-1/2" />
                </div>
              </div>
              <div className="h-8 w-8 bg-zinc-900 rounded" />
            </Card>
          ))}
        </div>
      );
    }

    if (documents.length === 0) {
      return (
        <Card className="border-zinc-900 bg-zinc-950/40 p-8 flex flex-col items-center justify-center text-center min-h-[260px]" glow>
          <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
            <FileText className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-white mb-1">No research papers uploaded</h3>
          <p className="text-xs text-zinc-500 max-w-sm mb-5 leading-relaxed">
            Upload your reference scientific papers to this project. We will index and parse them for context-cited Q&A.
          </p>
          <Button 
            type="button"
            variant="secondary" 
            size="sm" 
            className="flex items-center gap-2"
            onClick={() => !isUploading && fileInputRef.current?.click()}
          >
            <UploadCloud className="h-4 w-4" /> Upload First PDF
          </Button>
        </Card>
      );
    }

    return (
      <div className="space-y-2.5">
        {documents.map((doc) => {
          const isSelected = selectedDocument?.id === doc.id;
          return (
            <Card 
              key={doc.id} 
              onClick={() => handleSelectDocument(doc)}
              className={`
                border p-4 flex items-center justify-between gap-4 hover:border-zinc-800 transition-all hover:bg-zinc-900/10 group cursor-pointer
                ${isSelected 
                  ? 'border-indigo-500/50 bg-indigo-500/5 shadow-lg shadow-indigo-500/[0.02]' 
                  : 'border-zinc-900/80 bg-zinc-950/40'
                }
              `}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors
                  ${isSelected
                    ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                  }
                `}>
                  <FileIcon className="h-5 w-5 stroke-[1.8]" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h4 className={`text-xs font-semibold truncate pr-4 transition-colors
                    ${isSelected ? 'text-indigo-400 font-bold' : 'text-zinc-100'}
                  `}>
                    {doc.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2.5 text-[10px] text-zinc-550">
                    <span className="truncate max-w-[120px] sm:max-w-[180px] md:max-w-xs">{doc.original_filename}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-800 shrink-0" />
                    <span>{formatFileSize(doc.file_size)}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-800 shrink-0" />
                    <span className="flex items-center gap-1 shrink-0">
                      <Calendar className="h-3 w-3 text-zinc-500" />
                      {formatDate(doc.uploaded_at)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation(); // Avoid setting deleted paper as active document
                  setDocToDelete(doc);
                  setIsDeleteModalOpen(true);
                }}
                className={`p-2 rounded-lg border border-zinc-900 bg-zinc-950/40 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/5 hover:border-rose-500/20 transition-all focus:outline-none
                  ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'}
                `}
                title="Delete Document"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-black text-zinc-100 overflow-hidden font-sans">
      
      {/* Workspace Header */}
      <header className="h-14 border-b border-zinc-900 bg-zinc-950/60 backdrop-blur-md px-6 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-xs font-medium">Exit Workspace</span>
          </Link>
          <div className="h-4 w-[1px] bg-zinc-900" />
          <div className="flex items-center gap-2 text-xs text-zinc-455 font-medium">
            <FolderOpen className="h-4 w-4 text-indigo-400" />
            <span>Workspace</span>
            <span className="text-zinc-700">/</span>
            <span className="text-white font-semibold">{currentProject.title}</span>
          </div>
        </div>

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button 
            type="button"
            onClick={() => setShowModelDropdown(!showModelDropdown)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-700 text-xs font-medium text-zinc-300 transition-all focus:outline-none"
          >
            <Cpu className="h-3.5 w-3.5 text-indigo-400" />
            <span>{activeModel.name}</span>
            <ChevronDown className={`h-3 w-3 text-zinc-500 transition-transform duration-200 ${showModelDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showModelDropdown && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowModelDropdown(false)} />
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-zinc-800 bg-zinc-950 p-1.5 shadow-2xl shadow-black z-40 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-2.5 py-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                  Select Reasoning Model
                </div>
                <div className="space-y-1">
                  {MODELS.map((model) => (
                    <button
                      type="button"
                      key={model.id}
                      onClick={() => {
                        setSelectedModel(model.id);
                        setShowModelDropdown(false);
                      }}
                      className={`
                        w-full text-left px-2.5 py-2 rounded-lg flex flex-col transition-colors
                        ${selectedModel === model.id 
                          ? 'bg-indigo-600/10 text-white border border-indigo-500/20' 
                          : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-transparent'
                        }
                      `}
                    >
                      <span className="text-xs font-medium">{model.name}</span>
                      <span className="text-[10px] text-zinc-550 mt-0.5">{model.type}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar Panel - Folder Switcher & API Status */}
        <aside className="w-60 border-r border-zinc-900 bg-zinc-950/20 flex flex-col justify-between shrink-0 hidden md:flex">
          <div className="p-4 space-y-6 overflow-y-auto">
            
            {/* Folder List Switcher */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pl-1">
                Active Research Folders
              </div>
              <div className="space-y-1.5">
                {allProjects.map((p) => {
                  const isActive = p.id === currentProject.id;
                  return (
                    <Link key={p.id} href={`/workspace/${p.id}`} className="block">
                      <button
                        type="button"
                        className={`
                          w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border text-left transition-all truncate
                          ${isActive 
                            ? 'bg-indigo-600/10 text-white border-indigo-500/20 font-semibold' 
                            : 'hover:bg-zinc-900/40 text-zinc-400 hover:text-zinc-200 border-transparent'
                          }
                        `}
                      >
                        <span>📁</span>
                        <span className="truncate">{p.title}</span>
                      </button>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Ingestion Status Info box */}
            <Card className="bg-zinc-950/40 border-zinc-900/60 p-3.5 space-y-2 text-left">
              <div className="flex items-center gap-2 text-[10px] font-semibold text-zinc-450 uppercase tracking-wider">
                <Database className="h-3.5 w-3.5 text-indigo-400" />
                <span>Upload Instructions</span>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Upload primary research PDFs here. Standard paper format yields the highest parsing efficiency. Max file size: 25 MB.
              </p>
            </Card>
          </div>

          {/* Connected API Status Indicator */}
          <div className="p-4 border-t border-zinc-900 bg-zinc-950/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Database className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
              <span>Supabase Storage</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-500">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Bucket Connected</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Private ACL</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Panel (Upload, Metadata & Documents list / PDF Viewer) */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-zinc-950 p-6 border-r border-zinc-900 font-sans">
          
          {/* Project Details Section */}
          <div className="mb-6 space-y-1">
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              {currentProject.title}
            </h1>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              {currentProject.description || 'No description provided for this research folder.'}
            </p>
          </div>

          {selectedDocument ? (
            /* Document Reader Mode Split Layout */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              
              {/* Left Column: Stacked upload zone & compact document listing (Span 1) */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* Compact Upload button/card */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-1">
                      Upload Paper
                    </h2>
                  </div>
                  {renderUploadForm()}
                </div>

                {/* Compact Document listing */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-1">
                      Indexed Papers ({documents.length})
                    </h2>
                  </div>
                  {renderDocumentsList()}
                </div>

              </div>

              {/* Right Column: PDF Viewer Canvas (Span 2) */}
              <div className="lg:col-span-2 h-[calc(100vh-12.5rem)] min-h-[550px] relative">
                {loadingPdfUrl ? (
                  <Card className="h-full border-zinc-900 bg-zinc-950/40 p-0 flex items-center justify-center animate-pulse">
                    <div className="text-center space-y-3">
                      <div className="h-8 w-8 rounded-full border-t-2 border-indigo-500 border-r-2 border-transparent animate-spin mx-auto" />
                      <p className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest animate-pulse">Generating view token...</p>
                    </div>
                  </Card>
                ) : selectedPdfUrl ? (
                  <PDFViewer url={selectedPdfUrl} title={selectedDocument.title} />
                ) : (
                  <Card className="h-full border-zinc-900 bg-zinc-950/40 p-0 flex items-center justify-center">
                    <PDFError onRetry={() => handleSelectDocument(selectedDocument)} />
                  </Card>
                )}
              </div>

            </div>
          ) : (
            /* Default Dashboard Mode Layout */
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              
              {/* Upload PDF Section (Span 1) */}
              <div className="xl:col-span-1 space-y-4">
                <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider pl-1">
                  Upload Scientific Paper
                </h2>
                {renderUploadForm()}
              </div>

              {/* Document List Section (Span 2) */}
              <div className="xl:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider pl-1">
                    Indexed Project Papers ({documents.length})
                  </h2>
                </div>
                {renderDocumentsList()}
              </div>

            </div>
          )}
        </main>

        {/* Right Panel: AI Synthesis Canvas Placeholders */}
        <section className="w-80 lg:w-96 bg-zinc-950 shrink-0 flex flex-col overflow-hidden border-l border-zinc-900">
          
          {/* Tab Selection */}
          <div className="flex border-b border-zinc-900 bg-zinc-950/60 p-2 shrink-0 gap-1.5">
            {[
              { id: 'chat', label: 'AI Chat', icon: MessageSquare },
              { id: 'review', label: 'Lit Review', icon: Sparkles },
              { id: 'matrix', label: 'Comparison', icon: Database }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCanvasTab === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveCanvasTab(tab.id as any)}
                  className={`
                    flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all
                    ${isActive 
                      ? 'bg-indigo-600/15 text-white border-indigo-500/20' 
                      : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/40'
                    }
                  `}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Canvas Tab Content Panel */}
          <div className="flex-1 p-6 overflow-y-auto flex flex-col items-center justify-center text-center bg-zinc-950/20 relative">
            <div className="absolute top-0 right-1/4 h-32 w-32 rounded-full bg-indigo-600/[0.02] blur-[40px] pointer-events-none" />
            
            {activeCanvasTab === 'chat' && (
              <div className="max-w-sm space-y-5 animate-in fade-in duration-200">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center shadow-lg shadow-black/40">
                  <MessageSquare className="h-6 w-6 text-indigo-400 stroke-[1.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-white">AI Consultations</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Interactive grounded consultations with your literature. Run document Q&A and retrieve citations matched directly to source page coordinates.
                  </p>
                </div>
                <span className="inline-block px-3 py-1 text-[9px] font-bold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase">
                  Coming Soon
                </span>
              </div>
            )}

            {activeCanvasTab === 'review' && (
              <div className="max-w-sm space-y-5 animate-in fade-in duration-200">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center shadow-lg shadow-black/40">
                  <Sparkles className="h-6 w-6 text-indigo-400 stroke-[1.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-white">Literature Review Builder</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Synthesize methodologies, parameters, and findings across multiple uploaded papers to generate cohesive reviews.
                  </p>
                </div>
                <span className="inline-block px-3 py-1 text-[9px] font-bold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase">
                  Coming Soon
                </span>
              </div>
            )}

            {activeCanvasTab === 'matrix' && (
              <div className="max-w-sm space-y-5 animate-in fade-in duration-200">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center shadow-lg shadow-black/40">
                  <Database className="h-6 w-6 text-indigo-400 stroke-[1.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-white">Comparison Matrix</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Cross-examine key characteristics, datasets, baselines, and accuracy metrics side-by-side in a comparative matrix layout.
                  </p>
                </div>
                <span className="inline-block px-3 py-1 text-[9px] font-bold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase">
                  Coming Soon
                </span>
              </div>
            )}

          </div>
        </section>

      </div>

      {/* Document Delete Confirmation Modal */}
      <ConfirmDocDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDocToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        documentTitle={docToDelete?.title || ''}
      />
    </div>
  );
}
