'use client';

import { supabase } from '../supabase';
import { GeneratedChunk } from './chunkGenerator';

/**
 * Inserts the generated chunks into the document_chunks Supabase table in batch.
 */
export async function insertDocumentChunks(
  documentId: string,
  chunks: GeneratedChunk[]
): Promise<void> {
  if (chunks.length === 0) return;

  const dbChunks = chunks.map(chunk => ({
    document_id: documentId,
    chunk_index: chunk.chunkIndex,
    page_number: chunk.pageNumber,
    content: chunk.content,
    character_count: chunk.characterCount,
  }));

  // Batch insert into Supabase
  const { error } = await supabase
    .from('document_chunks')
    .insert(dbChunks);

  if (error) {
    console.error('Error inserting document chunks:', error);
    throw new Error(`Database chunk storage failure: ${error.message}`);
  }
}
