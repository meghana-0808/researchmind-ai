'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  Sparkles, 
  Folder, 
  FileText, 
  MessageSquare, 
  History, 
  TrendingUp, 
  Plus,
  MoreVertical,
  Edit2,
  Trash2
} from 'lucide-react';
import { projectService } from '@/lib/projectService';
import { Project } from '@/types';
import { useToast } from '@/components/ui/Toast';
import ProjectModal from '@/components/ui/ProjectModal';
import ConfirmDeleteModal from '@/components/ui/ConfirmDeleteModal';

// Project card dropdown menu
const ProjectDropdown: React.FC<{ onRename: () => void; onDelete: () => void }> = ({ onRename, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-32 rounded-lg border border-zinc-800 bg-zinc-950 p-1 shadow-2xl shadow-black z-30 animate-in fade-in slide-in-from-top-1 duration-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpen(false);
              onRename();
            }}
            className="w-full text-left px-2.5 py-2 text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-md flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Edit2 className="h-3.5 w-3.5 text-zinc-400 hover:text-white" />
            Rename
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpen(false);
              onDelete();
            }}
            className="w-full text-left px-2.5 py-2 text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-md flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5 text-rose-400" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

// Skeleton Loader
const ProjectSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
    {[1, 2, 3, 4].map((i) => (
      <Card key={i} className="border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between min-h-[180px] animate-pulse">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="h-4 bg-zinc-900 rounded w-1/2" />
            <div className="h-8 bg-zinc-900 rounded w-8" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3 bg-zinc-900/80 rounded w-5/6" />
            <div className="h-3 bg-zinc-900/80 rounded w-2/3" />
          </div>
        </div>
        <div className="flex items-center gap-4 mt-6 border-t border-zinc-900/60 pt-4">
          <div className="h-3 bg-zinc-900 rounded w-1/4" />
          <div className="h-3 bg-zinc-900 rounded w-1/4" />
        </div>
      </Card>
    ))}
  </div>
);

function DashboardContent() {
  const { user } = useAuth();
  const toast = useToast();
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  
  // Modal states
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  // Delete confirm states
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const loadProjects = useCallback(async () => {
    if (!user?.id) return;
    setLoadingProjects(true);
    try {
      const fetched = await projectService.fetchProjects(user.id);
      setProjects(fetched);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load research projects.');
    } finally {
      setLoadingProjects(false);
    }
  }, [user?.id, toast]);

  useEffect(() => {
    if (user?.id) {
      loadProjects();
    }
  }, [user?.id, loadProjects]);

  // Format current date
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const stats = [
    { label: 'Research Folders', value: loadingProjects ? '...' : String(projects.length), icon: Folder, color: 'text-indigo-400 bg-indigo-500/10' },
    { label: 'Papers Indexed', value: '0', icon: FileText, color: 'text-cyan-400 bg-cyan-500/10' },
    { label: 'AI Consultations', value: '0', icon: MessageSquare, color: 'text-purple-400 bg-purple-500/10' },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleProjectSubmit = async (title: string, description?: string) => {
    if (!user?.id) return;
    
    if (editingProject) {
      // Rename operation
      try {
        const updated = await projectService.updateProject(editingProject.id, title, description);
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
        toast.success('Project renamed successfully!');
      } catch (err: any) {
        toast.error(err.message || 'Failed to rename project.');
        throw err;
      }
    } else {
      // Create operation
      try {
        const created = await projectService.createProject(user.id, title, description);
        setProjects(prev => [created, ...prev]);
        toast.success('Project created successfully!');
      } catch (err: any) {
        toast.error(err.message || 'Failed to create project.');
        throw err;
      }
    }
  };

  const handleProjectDelete = async () => {
    if (!projectToDelete) return;
    try {
      await projectService.deleteProject(projectToDelete.id);
      setProjects(prev => prev.filter(p => p.id !== projectToDelete.id));
      toast.success('Project deleted successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete project.');
      throw err;
    }
  };

  return (
    <>
      <Navbar />
      
      <main className="flex-1 bg-black pt-28 pb-16 relative overflow-hidden">
        {/* Glow ambient background details */}
        <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-12 left-1/4 h-96 w-96 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Dashboard Header greeting */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-zinc-900 pb-8 gap-4">
            <div>
              <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-1">
                {currentDate}
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                Welcome back,{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  {user?.fullName || user?.email?.split('@')[0]}
                </span>
                <span className="text-base animate-bounce">👋</span>
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Here is a summary of your active literature reviews and research progress.
              </p>
            </div>
            <Button 
              variant="primary" 
              className="flex items-center gap-2"
              onClick={() => {
                setEditingProject(null);
                setIsProjectModalOpen(true);
              }}
            >
              <Plus className="h-4 w-4" /> New Project
            </Button>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Card key={i} className="border-zinc-900 bg-zinc-950/40 p-5 flex items-center gap-4 hoverEffect">
                  <div className={`p-3 rounded-lg ${stat.color} shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-white tracking-tight">{stat.value}</span>
                    <span className="block text-xs text-zinc-500 font-medium mt-0.5">{stat.label}</span>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Core Dashboard Content Split */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            
            {/* Left Col: Projects List (Span 2) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-200 flex items-center gap-2">
                  <Folder className="h-4 w-4 text-indigo-400" /> Active Research Folders
                </h2>
              </div>

              {loadingProjects ? (
                <ProjectSkeleton />
              ) : projects.length === 0 ? (
                <Card className="border-zinc-900 bg-zinc-950/40 p-8 flex flex-col items-center justify-center text-center min-h-[300px]" glow>
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                    <Folder className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">No research folders yet</h3>
                  <p className="text-xs text-zinc-500 max-w-sm mb-6 leading-relaxed">
                    Start by creating a new research project folder to organize, parse, and analyze your scientific papers with AI.
                  </p>
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="flex items-center gap-2"
                    onClick={() => {
                      setEditingProject(null);
                      setIsProjectModalOpen(true);
                    }}
                  >
                    <Plus className="h-4 w-4" /> Create First Project
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                  {projects.map((project) => (
                    <Card 
                      key={project.id} 
                      className="border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between min-h-[180px] hoverEffect group/card"
                      hoverEffect
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <Link href={`/workspace?project=${project.id}`} className="block hover:underline">
                            <h3 className="text-sm font-semibold text-white group-hover/card:text-indigo-400 transition-colors line-clamp-1">
                              📁 {project.title}
                            </h3>
                          </Link>
                          <div className="shrink-0">
                            <ProjectDropdown 
                              onRename={() => {
                                setEditingProject(project);
                                setIsProjectModalOpen(true);
                              }}
                              onDelete={() => {
                                setProjectToDelete(project);
                                setIsDeleteModalOpen(true);
                              }}
                            />
                          </div>
                        </div>
                        
                        {project.description && (
                          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-4 mt-6 border-t border-zinc-900/65 pt-4 text-[10px] text-zinc-500 font-medium">
                        <span>Created: {formatDate(project.created_at)}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                        <span>Updated: {formatDate(project.updated_at)}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Right Col: Activity Feed (Span 1) */}
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-zinc-200 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-purple-400" /> Recent Research Activity
              </h2>
              
              <Card className="border-zinc-900 bg-zinc-950/40 p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
                <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                  <History className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">No recent activity</h3>
                <p className="text-xs text-zinc-500 max-w-[200px] leading-relaxed">
                  Your academic reading history and synthesis sessions will be displayed here once you start researching.
                </p>
              </Card>
            </div>

          </div>

        </div>
      </main>

      <Footer />

      {/* Project Create/Rename Modal */}
      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSubmit={handleProjectSubmit}
        project={editingProject}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setProjectToDelete(null);
        }}
        onConfirm={handleProjectDelete}
        project={projectToDelete}
      />
    </>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
