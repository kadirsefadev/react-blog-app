import { supabase } from '../lib/supabase';
import type { Post, PaginatedResponse } from '../types';

export const postsService = {
  // Get all published posts for public feed
  async getPosts(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Post>> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from('posts')
      .select(`
        id,
        slug,
        title,
        summary,
        status,
        created_at,
        updated_at,
        profiles!inner (
          display_name
        )
      `, { count: 'exact' })
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;

    return {
      data: (data || []) as unknown as Post[],
      count: count || 0,
      page,
      limit,
      hasMore: (count || 0) > to + 1,
    };
  },

  // Get single post by slug
  async getPostBySlug(slug: string): Promise<Post | null> {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        id,
        slug,
        title,
        summary,
        content,
        status,
        created_at,
        updated_at,
        profiles!inner (
          display_name
        )
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }

    return data as unknown as Post;
  },

  // Get user's own posts
  async getUserPosts(userId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<Post>> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from('posts')
      .select('*', { count: 'exact' })
      .eq('author_id', userId)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;

    return {
      data: (data || []) as unknown as Post[],
      count: count || 0,
      page,
      limit,
      hasMore: (count || 0) > to + 1,
    };
  },

  // Create new post
  async createPost(post: any): Promise<Post> {
    const { data, error } = await supabase
      .from('posts')
      .insert(post)
      .select()
      .single();

    if (error) throw error;
    return data as unknown as Post;
  },

  // Update post
  async updatePost(id: string, updates: any): Promise<Post> {
    const { data, error } = await supabase
      .from('posts')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as unknown as Post;
  },

  // Delete post
  async deletePost(id: string): Promise<void> {
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};