'use client';

import React, { useState, useEffect } from 'react';
import Button from './Button';
import Card from './Card';
import { X, Sparkles } from 'lucide-react';
import { Project } from '@/types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, description?: string) => Promise<void>;
  project?: Project | null; // If provided, we are editing/renaming
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  project,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
    setError(null);
  }, [project, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Project title is required');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit(trimmedTitle, description.trim() || undefined);
      onClose();
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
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
        className="relative w-full max-w-lg border-zinc-800 bg-zinc-950 p-6 z-10 overflow-hidden shadow-2xl shadow-black/80"
        glow
      >
        <div className="absolute top-0 right-1/4 h-32 w-32 rounded-full bg-indigo-600/5 blur-[40px] pointer-events-none" />
        
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-5">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="h-6 w-6 rounded bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shrink-0">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </span>
            {project ? 'Rename Project' : 'Create New Project'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="project-title" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Project Title <span className="text-indigo-400">*</span>
            </label>
            <input
              id="project-title"
              type="text"
              required
              disabled={isSubmitting}
              placeholder="e.g., Synthetic Biology Baseline"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              className="w-full text-sm bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="project-desc" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Description <span className="text-zinc-500">(Optional)</span>
            </label>
            <textarea
              id="project-desc"
              disabled={isSubmitting}
              placeholder="Provide a brief summary of the research topic and objectives..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full text-sm bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isSubmitting}
              size="sm"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || !title.trim()}
              size="sm"
              className="min-w-[100px]"
            >
              {isSubmitting ? 'Saving...' : project ? 'Save Changes' : 'Create Project'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ProjectModal;
