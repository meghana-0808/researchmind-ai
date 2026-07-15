import React from 'react';
import Link from 'next/link';
import { Sparkles, GitBranch, MessageSquare, Globe } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-zinc-900 overflow-hidden">
      {/* Decorative subtle ambient light */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 h-44 w-[600px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Logo & Pitch */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600">
                <Sparkles className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="font-semibold text-base tracking-tight text-white">
                ResearchMind <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AI</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-500">
              Accelerating standard research lifecycles by automating lit reviews, synthesis, and comparative paper matrices.
            </p>
          </div>

          {/* Links Section 1 */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#workflow" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Workflow
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-2">
                  Pricing <span className="px-1.5 py-0.5 text-[9px] font-semibold text-indigo-400 bg-indigo-500/10 rounded-full border border-indigo-500/20 scale-90">Soon</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Links Section 2 */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Vision / About
                </a>
              </li>
              <li>
                <a href="https://arxiv.org" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Academic Source
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Developer API
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase">Community</h3>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800 transition-all" title="GitHub">
                <GitBranch className="h-4.5 w-4.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800 transition-all" title="Twitter">
                <MessageSquare className="h-4.5 w-4.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800 transition-all" title="LinkedIn">
                <Globe className="h-4.5 w-4.5" />
              </a>
            </div>
            <p className="text-xs text-zinc-600 leading-normal">
              For enterprise inquiries contact info@researchmind.ai
            </p>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-zinc-900 gap-4">
          <p className="text-xs text-zinc-600">&copy; {currentYear} ResearchMind AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
