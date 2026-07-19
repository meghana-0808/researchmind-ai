'use client';

import { ExtractedPage } from './pdfExtractor';

export interface CleanedPage {
  pageNumber: number;
  text: string;
}

/**
 * Normalizes whitespaces, removes horizontal space noise, deletes hyphenated line breaks, 
 * and trims consecutive newlines down to exactly 2 to preserve clean paragraph boundaries.
 */
export function cleanText(text: string): string {
  if (!text) return '';

  // 1. Normalize line endings (replace \r\n and \r with \n)
  let cleaned = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // 2. Join hyphenated words at line endings (e.g., "process-\ning" -> "processing")
  cleaned = cleaned.replace(/(\w+)-\s*\n\s*(\w+)/g, '$1$2');

  // 3. Clean up horizontal whitespace on each line
  const lines = cleaned.split('\n');
  const cleanedLines = lines.map(line => {
    // Replace multiple spaces and tabs with a single space, then trim horizontal whitespace
    return line.replace(/[ \t]+/g, ' ').trim();
  });

  // Re-assemble the text
  cleaned = cleanedLines.join('\n');

  // 4. Remove excessive consecutive newlines (more than 2 -> exactly 2 to preserve clean paragraphs)
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');

  // 5. Trim leading/trailing whitespace of the entire document
  return cleaned.trim();
}

/**
 * Cleans an array of extracted PDF pages.
 */
export function cleanPages(pages: ExtractedPage[]): CleanedPage[] {
  return pages.map(page => ({
    pageNumber: page.pageNumber,
    text: cleanText(page.text),
  }));
}
