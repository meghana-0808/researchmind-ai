'use client';

import React from 'react';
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
  ArrowRight,
  Database,
  User,
  Plus
} from 'lucide-react';

function DashboardContent() {
  const { user } = useAuth();
  
  // Format current date
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const stats = [
    { label: 'Research Folders', value: '0', icon: Folder, color: 'text-indigo-400 bg-indigo-500/10' },
    { label: 'Papers Indexed', value: '0', icon: FileText, color: 'text-cyan-400 bg-cyan-500/10' },
    { label: 'AI Consultations', value: '0', icon: MessageSquare, color: 'text-purple-400 bg-purple-500/10' },
  ];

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
            <Link href="/workspace">
              <Button variant="primary" className="flex items-center gap-2">
                <Plus className="h-4 w-4" /> New Project
              </Button>
            </Link>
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

              <Card className="border-zinc-900 bg-zinc-950/40 p-8 flex flex-col items-center justify-center text-center min-h-[300px]" glow>
                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                  <Folder className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">No research folders yet</h3>
                <p className="text-xs text-zinc-500 max-w-sm mb-6 leading-relaxed">
                  Start by creating a new research project folder to organize, parse, and analyze your scientific papers with AI.
                </p>
                <Link href="/workspace">
                  <Button variant="primary" size="sm" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" /> Create First Project
                  </Button>
                </Link>
              </Card>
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
