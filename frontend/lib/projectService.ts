import { supabase } from './supabase';
import { Project } from '@/types';

export const projectService = {
  /**
   * Fetches all projects belonging to the specified user, sorted by updated_at DESC.
   */
  async fetchProjects(userId: string): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
    return data || [];
  },

  /**
   * Creates a new project in the projects table.
   */
  async createProject(userId: string, title: string, description?: string): Promise<Project> {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      throw new Error('Project title cannot be empty.');
    }

    const { data, error } = await supabase
      .from('projects')
      .insert({
        user_id: userId,
        title: trimmedTitle,
        description: description?.trim() || null,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating project:', error);
      throw error;
    }
    return data;
  },

  /**
   * Updates an existing project's title and description.
   */
  async updateProject(projectId: string, title: string, description?: string): Promise<Project> {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      throw new Error('Project title cannot be empty.');
    }

    const { data, error } = await supabase
      .from('projects')
      .update({
        title: trimmedTitle,
        description: description?.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', projectId)
      .select()
      .single();

    if (error) {
      console.error('Error updating project:', error);
      throw error;
    }
    return data;
  },

  /**
   * Deletes a project by its ID.
   */
  async deleteProject(projectId: string): Promise<void> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', projectId);

    if (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  }
};
