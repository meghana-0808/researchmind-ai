import { supabase } from './supabase';
import { Document } from '@/types';

export const documentService = {
  /**
   * Fetches all documents belonging to a project, validated by project_id and user_id.
   */
  async fetchDocuments(projectId: string, userId: string): Promise<Document[]> {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('project_id', projectId)
      .eq('user_id', userId)
      .order('uploaded_at', { ascending: false });

    if (error) {
      console.error('Error fetching documents:', error);
      throw error;
    }
    return data || [];
  },

  /**
   * Uploads a PDF to Supabase Storage and records its metadata in the documents table.
   */
  async uploadDocument(
    projectId: string,
    userId: string,
    file: File,
    title: string,
    onProgress?: (progress: number) => void
  ): Promise<Document> {
    if (file.type !== 'application/pdf') {
      throw new Error('Only PDF files are accepted.');
    }

    const maxBytes = 25 * 1024 * 1024; // 25 MB
    if (file.size > maxBytes) {
      throw new Error('File size exceeds the 25 MB limit.');
    }

    const fileExt = file.name.split('.').pop() || 'pdf';
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const storagePath = `${userId}/${projectId}/${uniqueName}`;

    // Upload to Supabase Storage bucket 'documents'
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false,
        // Pass upload progress callback if supported by supabase-js client
        // @ts-ignore
        onUploadProgress: (event: any) => {
          if (onProgress && event.total) {
            const pct = Math.round((event.loaded / event.total) * 100);
            onProgress(pct);
          }
        }
      });

    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      throw uploadError;
    }

    // Insert metadata into documents table
    const { data: dbData, error: dbError } = await supabase
      .from('documents')
      .insert({
        project_id: projectId,
        user_id: userId,
        title: title.trim() || file.name,
        original_filename: file.name,
        storage_path: storagePath,
        file_size: file.size,
        mime_type: file.type,
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database insert error:', dbError);
      // Clean up uploaded storage file if database insert fails
      await supabase.storage.from('documents').remove([storagePath]);
      throw dbError;
    }

    return dbData;
  },

  /**
   * Deletes a document from both Supabase Storage and the database.
   */
  async deleteDocument(documentId: string, storagePath: string, userId: string): Promise<void> {
    // 1. Delete from database
    const { error: dbError } = await supabase
      .from('documents')
      .delete()
      .eq('id', documentId)
      .eq('user_id', userId);

    if (dbError) {
      console.error('Database delete error:', dbError);
      throw dbError;
    }

    // 2. Delete from Supabase Storage
    const { error: storageError } = await supabase.storage
      .from('documents')
      .remove([storagePath]);

    if (storageError) {
      // Log storage warning, but do not block client if DB delete succeeded.
      console.warn('Storage delete warning:', storageError);
    }
  },

  /**
   * Generates a temporary signed URL to download or view a private document.
   */
  async getSignedUrl(storagePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('documents')
      .createSignedUrl(storagePath, 3600);

    if (error) {
      console.error('Error generating signed URL:', error);
      throw error;
    }
    return data?.signedUrl || '';
  }
};
