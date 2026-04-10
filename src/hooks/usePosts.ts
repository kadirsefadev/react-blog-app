import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '../services/posts';

export const usePosts = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['posts', page, limit],
    queryFn: () => postsService.getPosts(page, limit),
    staleTime: 5 * 60 * 1000, // 5 dakika
  });
};

export const usePost = (slug: string) => {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => postsService.getPostBySlug(slug),
    enabled: !!slug,
  });
};

export const useUserPosts = (userId: string, page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['user-posts', userId, page, limit],
    queryFn: () => postsService.getUserPosts(userId, page, limit),
    enabled: !!userId,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsService.createPost,
    onSuccess: () => {
      // Postları geçersiz kıl ve yeniden getir
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['user-posts'] });
    },
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: any }) =>
      postsService.updatePost(id, updates),
    onSuccess: (data) => {
      // Belirli postu güncelle
      queryClient.setQueryData(['post', data.slug], data);
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['user-posts'] });
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsService.deletePost,
    onSuccess: () => {
      // Tüm post sorgularını geçersiz kıl
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['user-posts'] });
      queryClient.invalidateQueries({ queryKey: ['post'] });
    },
  });
};
