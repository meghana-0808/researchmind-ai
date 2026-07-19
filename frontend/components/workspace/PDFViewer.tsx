'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import PDFToolbar from './PDFToolbar';
import PDFLoader from './PDFLoader';
import PDFError from './PDFError';
import Card from '../ui/Card';

interface PDFViewerProps {
  url: string;
  title: string;
}

declare global {
  interface Window {
    pdfjsLib: any;
  }
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ url, title }) => {
  const [pdfjsLoaded, setPdfjsLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // PDF.js Document & Page parameters
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const renderTaskRef = useRef<any>(null);

  // 1. Load PDF.js from Cloudflare CDN
  useEffect(() => {
    if (window.pdfjsLib) {
      setPdfjsLoaded(true);
      return;
    }

    const scriptId = 'pdfjs-script-cdn';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.async = true;
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        setPdfjsLoaded(true);
      };
      script.onerror = () => {
        setError('Failed to load PDF rendering library scripts from CDN.');
        setLoading(false);
      };
      document.body.appendChild(script);
    } else {
      // Script script is already present but maybe still loading
      const interval = setInterval(() => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          setPdfjsLoaded(true);
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, []);

  // 2. Load PDF Document from signed URL
  const loadPdfDocument = useCallback(async () => {
    if (!pdfjsLoaded || !url) return;

    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setPageNumber(1);

    try {
      const loadingTask = window.pdfjsLib.getDocument({
        url,
        withCredentials: false
      });
      
      const pdf = await loadingTask.promise;
      setPdfDoc(pdf);
      setNumPages(pdf.numPages);
      setLoading(false);
    } catch (err: any) {
      console.error('PDF.js getDocument error:', err);
      setError(err.message || 'Failed to parse or load PDF file contents.');
      setLoading(false);
    }
  }, [pdfjsLoaded, url]);

  useEffect(() => {
    loadPdfDocument();
  }, [loadPdfDocument]);

  // 3. Render Canvas Page
  const renderPage = useCallback(async () => {
    if (!pdfDoc || !canvasRef.current) return;

    // Cancel current rendering if exists
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }

    try {
      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (!context) return;

      // Adjust high-DPI (Retina) display resolution sizing
      const dpr = window.devicePixelRatio || 1;
      canvas.width = viewport.width * dpr;
      canvas.height = viewport.height * dpr;
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;

      context.scale(dpr, dpr);

      const renderContext = {
        canvasContext: context,
        viewport,
      };

      const renderTask = page.render(renderContext);
      renderTaskRef.current = renderTask;

      await renderTask.promise;
      renderTaskRef.current = null;
    } catch (err: any) {
      if (err.name === 'RenderingCancelledException' || err.name === 'HeadingTaskCancelledException') {
        // Ignore expected cancellation during updates
      } else {
        console.error('Page render error:', err);
        setError('An error occurred during page rendering.');
      }
    }
  }, [pdfDoc, pageNumber, scale]);

  useEffect(() => {
    if (pdfDoc) {
      renderPage();
    }
  }, [pdfDoc, pageNumber, scale, renderPage]);

  // 4. Keyboard Shortcuts Paging & Fullscreen Exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
        return;
      }
      if (loading || error || !pdfDoc) return;
      if (e.key === 'ArrowLeft') {
        setPageNumber(prev => Math.max(1, prev - 1));
      } else if (e.key === 'ArrowRight') {
        setPageNumber(prev => Math.min(numPages, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loading, error, pdfDoc, numPages, isFullscreen]);

  // Pagination Actions
  const handlePrevPage = () => setPageNumber(prev => Math.max(1, prev - 1));
  const handleNextPage = () => setPageNumber(prev => Math.min(numPages, prev + 1));

  // Zoom Actions
  const handleZoomIn = () => setScale(prev => Math.min(3.0, prev + 0.25));
  const handleZoomOut = () => setScale(prev => Math.max(0.5, prev - 0.25));

  const handleFitWidth = async () => {
    if (!pdfDoc || !containerRef.current) return;
    try {
      const containerWidth = containerRef.current.clientWidth;
      const page = await pdfDoc.getPage(pageNumber);
      const unscaledViewport = page.getViewport({ scale: 1.0 });
      // Calculate fit scale (accounting for border and scrollbar space: ~32px)
      const fitScale = (containerWidth - 32) / unscaledViewport.width;
      setScale(fitScale);
    } catch (err) {
      console.error('Fit width calculation error:', err);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = url;
    link.download = title.endsWith('.pdf') ? title : `${title}.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenNewTab = () => {
    window.open(url, '_blank');
  };

  return (
    <Card 
      className={`flex flex-col border-zinc-900 overflow-hidden relative transition-all duration-300 ease-in-out
        ${isFullscreen 
          ? 'fixed inset-0 z-50 w-screen h-screen m-0 rounded-none bg-zinc-950 p-0 shadow-none' 
          : 'h-full bg-zinc-950/40 p-0'
        }
      `}
      glow={!isFullscreen}
    >
      {/* Loading Overlay */}
      {loading && <PDFLoader />}

      {/* Error Overlay */}
      {error && <PDFError message={error} onRetry={loadPdfDocument} />}

      {/* Toolbar Controls */}
      <PDFToolbar
        pageNumber={pageNumber}
        numPages={numPages}
        zoomScale={scale}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitWidth={handleFitWidth}
        onDownload={handleDownload}
        onOpenNewTab={handleOpenNewTab}
        disabled={loading || !!error}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
      />

      {/* Canvas Viewport container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto p-4 flex items-start justify-center bg-zinc-950/20"
      >
        <div className="shadow-2xl shadow-black/80 rounded border border-zinc-900 bg-zinc-900 overflow-hidden">
          <canvas ref={canvasRef} className="block" />
        </div>
      </div>
    </Card>
  );
};

export default PDFViewer;
