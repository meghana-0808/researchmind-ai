'use client';

export interface ExtractedPage {
  pageNumber: number;
  text: string;
}

/**
 * Dynamically loads PDF.js CDN script if not already present on window.
 */
function loadPdfJS(): Promise<any> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('PDF extraction is only supported in browser environments.'));
      return;
    }

    if (window.pdfjsLib) {
      resolve(window.pdfjsLib);
      return;
    }

    const scriptId = 'pdfjs-script-cdn';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    const configureWorkerAndResolve = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      resolve(window.pdfjsLib);
    };

    if (script) {
      // Script script is already loading, wait for it
      const interval = setInterval(() => {
        if (window.pdfjsLib) {
          clearInterval(interval);
          configureWorkerAndResolve();
        }
      }, 50);
      return;
    }

    script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.async = true;
    script.onload = () => {
      configureWorkerAndResolve();
    };
    script.onerror = () => {
      reject(new Error('Failed to load PDF parsing library scripts from CDN.'));
    };
    document.body.appendChild(script);
  });
}

/**
 * Extracts text from a PDF file page-by-page.
 * Handles empty and corrupted PDFs gracefully.
 */
export async function extractTextFromPdf(
  file: File,
  onProgress?: (currentPage: number, totalPages: number) => void
): Promise<ExtractedPage[]> {
  let pdfjsLib;
  try {
    pdfjsLib = await loadPdfJS();
  } catch (err: any) {
    throw new Error(`PDF library load failure: ${err.message}`);
  }

  let arrayBuffer: ArrayBuffer;
  try {
    arrayBuffer = await file.arrayBuffer();
  } catch (err: any) {
    throw new Error(`Failed to read file buffer: ${err.message}`);
  }

  let pdfDoc;
  try {
    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      useSystemFonts: true,
    });
    pdfDoc = await loadingTask.promise;
  } catch (err: any) {
    throw new Error('Corrupted PDF: Failed to open or parse the PDF document.');
  }

  const numPages = pdfDoc.numPages;
  if (numPages === 0) {
    throw new Error('Empty PDF: The document contains 0 pages.');
  }

  const extractedPages: ExtractedPage[] = [];
  let totalExtractedLength = 0;

  for (let i = 1; i <= numPages; i++) {
    try {
      const page = await pdfDoc.getPage(i);
      const textContent = await page.getTextContent();
      
      let pageText = '';
      let lastY: number | null = null;

      for (const item of textContent.items) {
        if ('str' in item) {
          const str = item.str;
          // transform array has structure [scaleX, skewX, skewY, scaleY, translateX, translateY]
          // item.transform[5] represents the y-coordinate (translateY)
          const y = item.transform ? item.transform[5] : null;

          if (lastY !== null && y !== null && Math.abs(lastY - y) > 5) {
            // Significant y-coordinate change, insert line break
            pageText += '\n' + str;
          } else {
            // Same line, add trailing space if not present
            pageText += (pageText.endsWith(' ') || str.startsWith(' ') ? '' : ' ') + str;
          }
          lastY = y;
        }
      }

      extractedPages.push({
        pageNumber: i,
        text: pageText,
      });

      totalExtractedLength += pageText.trim().length;

      if (onProgress) {
        onProgress(i, numPages);
      }
    } catch (err: any) {
      throw new Error(`Extraction failure: Failed to parse page ${i}.`);
    }
  }

  if (totalExtractedLength === 0) {
    throw new Error('Empty PDF: No text content could be extracted from the document.');
  }

  return extractedPages;
}
