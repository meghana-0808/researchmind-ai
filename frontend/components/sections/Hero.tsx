import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-black">
      {/* Premium Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#16161a_1px,transparent_1px),linear-gradient(to_bottom,#16161a_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Modern Gradient Orbs for Visual Premium Depth */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-xs text-indigo-400 font-medium tracking-wide animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Next-Generation Research Workspaces</span>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-none">
            Welcome to <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ResearchMind AI
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-zinc-400 leading-relaxed font-normal">
            Understand, compare, summarize, and generate literature reviews from research papers using AI. Accelerate your academic and corporate R&D workflow.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/workspace" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Get Started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <a href="#workflow" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto flex items-center justify-center">
              <Play className="h-4 w-4 text-zinc-400 fill-zinc-400/20" /> Watch Demo
            </Button>
          </a>
        </div>

        {/* Premium Dashboard Visualization Placeholder */}
        <div className="relative mt-16 max-w-4xl mx-auto rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-2 shadow-2xl shadow-indigo-500/5 backdrop-blur-md animate-in slide-in-from-bottom-8 duration-700">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <div className="rounded-lg overflow-hidden border border-zinc-900 bg-zinc-950 aspect-[16/9] flex flex-col">
            {/* Mock workspace tab controls */}
            <div className="h-10 bg-zinc-950 border-b border-zinc-900 px-4 flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
              </div>
              <div className="ml-4 h-5 w-40 rounded bg-zinc-900 border border-zinc-800" />
            </div>
            
            {/* Visual split layout display */}
            <div className="flex-1 grid grid-cols-12 text-left p-4 gap-4 overflow-hidden">
              {/* Sidebar layout item */}
              <div className="col-span-3 border-r border-zinc-900 pr-4 space-y-3 hidden md:block">
                <div className="h-6 bg-zinc-900/60 rounded w-3/4" />
                <div className="space-y-2 pt-2">
                  <div className="h-4 bg-zinc-900/40 rounded w-5/6" />
                  <div className="h-4 bg-zinc-900/40 rounded w-2/3" />
                  <div className="h-4 bg-zinc-900/40 rounded w-3/4" />
                </div>
              </div>

              {/* PDF Display item */}
              <div className="col-span-12 md:col-span-5 bg-zinc-900/30 rounded border border-zinc-900/50 p-4 space-y-4">
                <div className="h-4 bg-zinc-900 rounded w-1/3" />
                <div className="space-y-2">
                  <div className="h-2.5 bg-zinc-900/60 rounded" />
                  <div className="h-2.5 bg-zinc-900/60 rounded" />
                  <div className="h-2.5 bg-zinc-900/60 rounded" />
                  <div className="h-2.5 bg-zinc-900/60 rounded w-5/6" />
                </div>
                <div className="space-y-2 pt-4">
                  <div className="h-2.5 bg-zinc-900/60 rounded" />
                  <div className="h-2.5 bg-zinc-900/60 rounded w-3/4" />
                </div>
              </div>

              {/* Chat items */}
              <div className="col-span-12 md:col-span-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-4 bg-zinc-900 rounded w-2/3" />
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 space-y-2">
                    <div className="h-2 bg-indigo-400 rounded w-11/12" />
                    <div className="h-2 bg-indigo-400 rounded w-4/5" />
                    <div className="h-2 bg-indigo-400 rounded w-2/3" />
                  </div>
                </div>
                <div className="h-8 bg-zinc-900 border border-zinc-800 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
