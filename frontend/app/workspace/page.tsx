'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowLeft, 
  FolderPlus, 
  UploadCloud, 
  Database, 
  ChevronDown, 
  Cpu, 
  Lock, 
  AlertCircle,
  FileText,
  MessageSquare
} from 'lucide-react';
import { MODELS } from '@/constants';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function WorkspacePage() {
  return (
    <ProtectedRoute>
      <WorkspacePageContent />
    </ProtectedRoute>
  );
}

function WorkspacePageContent() {
  const [selectedModel, setSelectedModel] = useState('gemini-flash');
  const [showModelDropdown, setShowModelDropdown] = useState(false);

  const activeModel = MODELS.find(m => m.id === selectedModel) || MODELS[0];

  return (
    <div className="flex flex-col h-screen bg-black text-zinc-100 overflow-hidden font-sans">
      
      {/* Workspace Header */}
      <header className="h-14 border-b border-zinc-900 bg-zinc-950/60 backdrop-blur-md px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-xs font-medium">Exit Workspace</span>
          </Link>
          <div className="h-4 w-[1px] bg-zinc-900" />
          <div className="flex items-center gap-2 font-semibold text-sm text-white">
            <div className="h-6 w-6 rounded bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span>Workspace</span>
          </div>
        </div>

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button 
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
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-zinc-800 bg-zinc-950 p-1.5 shadow-2xl shadow-black z-45 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-2.5 py-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                  Select Reasoning Model
                </div>
                <div className="space-y-1">
                  {MODELS.map((model) => (
                    <button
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
                      <span className="text-[10px] text-zinc-500 mt-0.5">{model.type}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Workspace Panels Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Workspace Navigation Sidebar */}
        <aside className="w-64 border-r border-zinc-900 bg-zinc-950/20 flex flex-col justify-between shrink-0 hidden md:flex">
          <div className="p-4 space-y-6">
            
            {/* Project Folders Placeholder Header */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                <span>Research Projects</span>
                <button className="p-1 rounded hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors" title="New Project">
                  <FolderPlus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-1">
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-900/60 text-zinc-200 text-xs font-medium border border-zinc-800">
                  <span className="truncate">📁 Synthetic Biology Baseline</span>
                  <span className="text-[9px] text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-850">0 Papers</span>
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-zinc-900/40 text-zinc-500 hover:text-zinc-300 text-xs transition-colors">
                  <span className="truncate">📁 Solid State Electrolytes</span>
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-zinc-900/40 text-zinc-500 hover:text-zinc-300 text-xs transition-colors">
                  <span className="truncate">📁 NLP Citation Trees</span>
                </button>
              </div>
            </div>

            {/* Ingestion Bucket Placeholder */}
            <div className="pt-2">
              <div className="rounded-xl border border-dashed border-zinc-800/80 bg-zinc-950/40 p-4 text-center">
                <UploadCloud className="h-6 w-6 text-zinc-600 mx-auto mb-2" />
                <span className="block text-xs font-medium text-zinc-400">Supabase Ingestion</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Ready for Storage Buckets</span>
              </div>
            </div>
          </div>

          {/* Connected API Status Indicator */}
          <div className="p-4 border-t border-zinc-900 bg-zinc-950/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Database className="h-3.5 w-3.5 text-emerald-500" />
              <span>Integration Status</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-500">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Supabase Auth</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                <span>FastAPI Index</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Panel (PDF Canvas Sandbox Placeholder) */}
        <main className="flex-1 bg-zinc-950 flex flex-col items-center justify-center p-6 border-r border-zinc-900 overflow-y-auto">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg shadow-black">
              <FileText className="h-8 w-8 text-indigo-400 stroke-[1.5]" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-white">Document Viewer Sandbox</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                When a research paper is selected, a split-screen layout renders the parsed PDF coordinates here on the left side, keeping citations interactive.
              </p>
            </div>

            <Card className="bg-zinc-950 border-zinc-900/60 p-4 flex items-start gap-3 text-left">
              <AlertCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-xs font-semibold text-zinc-200">Supabase Ingestion Integration</h3>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  This panel will host the PDF Canvas viewer that loads documents uploaded to the Supabase Storage Bucket.
                </p>
              </div>
            </Card>
          </div>
        </main>

        {/* Right Panel (AI Synthesis Canvas Sandbox Placeholder) */}
        <section className="w-80 lg:w-96 bg-zinc-950 shrink-0 flex flex-col justify-center p-6 overflow-y-auto hidden sm:flex">
          <div className="max-w-sm w-full text-center space-y-6 mx-auto">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg shadow-black">
              <MessageSquare className="h-7 w-7 text-indigo-400 stroke-[1.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-semibold text-white">AI Synthesis Canvas</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Run single-document Q&A, compare data matrices, and generate structural literature reviews using FastAPI endpoints.
              </p>
            </div>

            <div className="space-y-2 text-left">
              <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pl-1">
                Integrations Pending
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-900 bg-zinc-950">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-zinc-600" />
                    <span className="text-xs font-medium text-zinc-500">FastAPI Chat Router</span>
                  </div>
                  <span className="text-[9px] font-semibold text-zinc-600 uppercase">POST</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-900 bg-zinc-950">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-zinc-600" />
                    <span className="text-xs font-medium text-zinc-500">Compare Matrix Router</span>
                  </div>
                  <span className="text-[9px] font-semibold text-zinc-600 uppercase">POST</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-900 bg-zinc-950">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-zinc-600" />
                    <span className="text-xs font-medium text-zinc-500">Literature Review Compile</span>
                  </div>
                  <span className="text-[9px] font-semibold text-zinc-600 uppercase">POST</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

