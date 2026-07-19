'use client';

import { CleanedPage } from './textCleaner';

export interface GeneratedChunk {
  chunkIndex: number;
  pageNumber: number;
  content: string;
  characterCount: number;
}

const DEFAULT_TARGET_SIZE = 1000;

/**
 * Splits a paragraph into sentence-based segments if it exceeds target size.
 */
function splitParagraphIntoSentences(paragraph: string, targetSize: number): string[] {
  if (paragraph.length <= targetSize) {
    return [paragraph];
  }

  // Split by sentence endings (. ! ?) followed by whitespace, utilizing positive lookbehind if supported.
  // We use a robust split that handles standard punctuation endings.
  const sentences = paragraph.split(/(?<=[.!?])\s+/);
  const segments: string[] = [];
  let currentSegment = '';

  for (const sentence of sentences) {
    if ((currentSegment + sentence).length > targetSize) {
      if (currentSegment) {
        segments.push(currentSegment.trim());
      }
      currentSegment = sentence;
    } else {
      currentSegment += (currentSegment ? ' ' : '') + sentence;
    }
  }

  if (currentSegment) {
    segments.push(currentSegment.trim());
  }

  // If any segment is still too long (e.g. no sentence delimiters), split by character length.
  const finalSegments: string[] = [];
  for (const segment of segments) {
    if (segment.length > targetSize) {
      let remaining = segment;
      while (remaining.length > 0) {
        finalSegments.push(remaining.substring(0, targetSize));
        remaining = remaining.substring(targetSize);
      }
    } else {
      finalSegments.push(segment);
    }
  }

  return finalSegments;
}

/**
 * Splits the cleaned text of pages into chunks.
 * Groups consecutive paragraphs to stay within targetSize, preserving paragraph boundaries.
 * Keeps track of sequential index, page number, and character count.
 */
export function generateChunks(
  pages: CleanedPage[],
  targetSize: number = DEFAULT_TARGET_SIZE
): GeneratedChunk[] {
  const chunks: GeneratedChunk[] = [];
  let chunkIndex = 0;

  for (const page of pages) {
    // Split page text into paragraphs
    const paragraphs = page.text.split('\n\n');
    let currentChunkText = '';

    for (const paragraph of paragraphs) {
      const trimmedPara = paragraph.trim();
      if (!trimmedPara) continue;

      // Handle large paragraphs by splitting them into smaller sentence chunks first
      const segments = splitParagraphIntoSentences(trimmedPara, targetSize);

      for (const segment of segments) {
        // If adding this segment to the current chunk exceeds target size, flush current chunk
        if (currentChunkText && (currentChunkText.length + segment.length + 2) > targetSize) {
          chunks.push({
            chunkIndex: chunkIndex++,
            pageNumber: page.pageNumber,
            content: currentChunkText.trim(),
            characterCount: currentChunkText.trim().length,
          });
          currentChunkText = '';
        }

        // Add segment to the chunk text
        if (currentChunkText) {
          currentChunkText += '\n\n' + segment;
        } else {
          currentChunkText = segment;
        }
      }
    }

    // Flush any remaining chunk for the page
    if (currentChunkText.trim()) {
      chunks.push({
        chunkIndex: chunkIndex++,
        pageNumber: page.pageNumber,
        content: currentChunkText.trim(),
        characterCount: currentChunkText.trim().length,
      });
    }
  }

  return chunks;
}
