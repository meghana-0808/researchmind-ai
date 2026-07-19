'use client';

import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import Card from '../ui/Card'; // components/workspace -> components/ui/Card

interface PDFErrorProps {
  message?: string;
  onRetry?: () => void;
}

export const PDFError: React.FC<PDFErrorProps> = ({
  message = 'Failed to load PDF document. The link may have expired or the file could be corrupt.',
  onRetry,
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6 bg-zinc-950/60 backdrop-blur-sm z-10 animate-in fade-in duration-200">
      <Card 
        className="max-w-md w-full border-rose-500/20 bg-zinc-950 text-center p-6"
        glow
      >
        <div className="absolute top-0 right-1/4 h-24 w-24 rounded-full bg-rose-600/5 blur-[30px] pointer-events-none" />
        
        <div className="h-12 w-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mx-auto mb-4">
          <AlertCircle className="h-6 w-6" />
        </div>

        <h3 className="text-sm font-bold text-white mb-2">Error Loading PDF</h3>
        <p className="text-xs text-zinc-400 leading-relaxed mb-6">
          {message}
        </p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors focus:outline-none cursor-pointer mx-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retry Connection
          </button>
        )}
      </Card>
    </div>
  );
};

export default PDFError;
