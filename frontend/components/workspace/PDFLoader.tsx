'use client';

import React from 'react';

export const PDFLoader: React.FC = () => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/70 backdrop-blur-sm z-10 animate-in fade-in duration-200">
      <div className="text-center space-y-4">
        {/* Animated pulse layout representation */}
        <div className="flex flex-col gap-2.5 max-w-[200px] w-full mx-auto">
          <div className="h-4 w-12 rounded bg-indigo-500/20 animate-pulse mx-auto" />
          <div className="h-3.5 w-32 rounded bg-zinc-800 animate-pulse mx-auto" />
          <div className="h-2 w-24 rounded bg-zinc-900 animate-pulse mx-auto" />
        </div>
        
        {/* Spinning indicator */}
        <div className="relative flex items-center justify-center h-10 w-10 mx-auto mt-2">
          <div className="absolute h-8 w-8 rounded-full border-t-2 border-indigo-500 border-r-2 border-transparent animate-spin" />
          <div className="h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
        </div>

        <p className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest animate-pulse">
          Parsing coordinates...
        </p>
      </div>
    </div>
  );
};

export default PDFLoader;
