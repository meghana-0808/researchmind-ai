'use client';

import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2,
  Download, 
  ExternalLink 
} from 'lucide-react';

interface PDFToolbarProps {
  pageNumber: number;
  numPages: number;
  zoomScale: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitWidth: () => void;
  onDownload: () => void;
  onOpenNewTab: () => void;
  disabled: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const PDFToolbar: React.FC<PDFToolbarProps> = ({
  pageNumber,
  numPages,
  zoomScale,
  onPrevPage,
  onNextPage,
  onZoomIn,
  onZoomOut,
  onFitWidth,
  onDownload,
  onOpenNewTab,
  disabled,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const formattedScale = Math.round(zoomScale * 100) + '%';

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md shrink-0">
      
      {/* Pagination Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled || pageNumber <= 1}
          onClick={onPrevPage}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none"
          title="Previous Page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="text-xs text-zinc-400 select-none min-w-[70px] text-center font-medium">
          Page <strong className="text-zinc-200">{pageNumber || 0}</strong> of <strong className="text-zinc-200">{numPages || 0}</strong>
        </span>

        <button
          type="button"
          disabled={disabled || pageNumber >= numPages}
          onClick={onNextPage}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none"
          title="Next Page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Zoom Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={onZoomOut}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none"
          title="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>

        <span className="text-xs text-zinc-400 select-none min-w-[50px] text-center font-semibold tracking-wide">
          {formattedScale}
        </span>

        <button
          type="button"
          disabled={disabled}
          onClick={onZoomIn}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none"
          title="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>

        <div className="h-4 w-[1px] bg-zinc-900 mx-1" />

        <button
          type="button"
          disabled={disabled}
          onClick={onFitWidth}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-indigo-400 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"
          title="Fit Width"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Fit</span>
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={onToggleFullscreen}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-indigo-400 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{isFullscreen ? 'Exit Full' : 'Fullscreen'}</span>
        </button>

        <div className="h-4 w-[1px] bg-zinc-900 mx-1" />

        <button
          type="button"
          onClick={onDownload}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-indigo-400 transition-colors focus:outline-none flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider"
          title="Download PDF"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Download</span>
        </button>

        <button
          type="button"
          onClick={onOpenNewTab}
          className="p-1.5 rounded-lg border border-zinc-900 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-indigo-400 transition-colors focus:outline-none flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider"
          title="Open in New Tab"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Tab</span>
        </button>
      </div>

    </div>
  );
};

export default PDFToolbar;
