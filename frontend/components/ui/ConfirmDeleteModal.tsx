'use client';

import React, { useState, useEffect } from 'react';
import Button from './Button';
import Card from './Card';
import { X, AlertTriangle } from 'lucide-react';
import { Project } from '@/types';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  project: Project | null;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  project,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setIsDeleting(false);
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await onConfirm();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to delete project. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={onClose} 
      />

      {/* Modal Content */}
      <Card 
        className="relative w-full max-w-md border-zinc-800 bg-zinc-950 p-6 z-10 overflow-hidden shadow-2xl shadow-black/80"
        glow
      >
        <div className="absolute top-0 right-1/4 h-24 w-24 rounded-full bg-rose-500/5 blur-[30px] pointer-events-none" />
        
        <div className="flex items-start justify-between border-b border-zinc-900 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5 text-rose-400" />
            </span>
            <div>
              <h2 className="text-base font-bold text-white">Delete Project</h2>
              <p className="text-[10px] text-zinc-500 mt-0.5">This action is irreversible</p>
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
            Are you sure you want to delete <strong className="text-zinc-200">"{project.title}"</strong>? All papers, chats, and other metadata linked to this project will be deleted.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isDeleting}
              size="sm"
            >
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
              {isDeleting ? 'Deleting...' : 'Delete Project'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ConfirmDeleteModal;
