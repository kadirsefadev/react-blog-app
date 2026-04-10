import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  Article as ArticleIcon,
} from '@mui/icons-material';
import { useCreatePost } from '../hooks/usePosts';
import { useAuth } from '../contexts/AuthContext';

const postSchema = z.object({
  title: z.string().min(1, 'Başlık gerekli'),
  summary: z.string().optional(),
  content: z.string().min(1, 'İçerik gerekli').max(1000, 'İçerik en fazla 1000 karakter olabilir'),
});

type PostForm = z.infer<typeof postSchema>;

export const CreatePostPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const createPostMutation = useCreatePost();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PostForm>({
    resolver: zodResolver(postSchema),
  });

  const content = watch('content') || '';
  const characterCount = content.length;
  const isOverLimit = characterCount > 1000;

  const onSubmit = async (data: PostForm) => {
    if (!user) return;

    try {
      const slug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      await createPostMutation.mutateAsync({
        ...data,
        slug,
        author_id: user.id,
        status: 'published',
      });

      navigate('/me/posts');
    } catch (error) {
      console.error('Post oluşturma hatası:', error);
    }
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box textAlign="center">
          <Alert severity="error" sx={{ mb: 3 }}>
            Bu sayfaya erişmek için giriş yapmanız gerekiyor.
          </Alert>
          <Button
            component="a"
            href="/"
            variant="contained"
            startIcon={<ArrowBackIcon />}
          >
            Ana sayfaya dön
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <ArticleIcon sx={{ fontSize: 32, mr: 2, color: 'primary.main' }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Yeni Post Oluştur
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            {/* Başlık */}
            <TextField
              {...register('title')}
              fullWidth
              label="Başlık"
              margin="normal"
              error={!!errors.title}
              helperText={errors.title?.message}
              sx={{ mb: 3 }}
            />

            {/* Özet */}
            <TextField
              {...register('summary')}
              fullWidth
              label="Özet"
              multiline
              rows={3}
              margin="normal"
              error={!!errors.summary}
              helperText={errors.summary?.message}
              sx={{ mb: 3 }}
            />

            {/* İçerik */}
            <TextField
              {...register('content')}
              fullWidth
              label="İçerik"
              multiline
              rows={12}
              margin="normal"
              error={!!errors.content || isOverLimit}
              helperText={
                errors.content?.message ||
                (isOverLimit ? 'Limit aşıldı!' : `${characterCount}/1000 karakter`)
              }
              sx={{ mb: 3 }}
            />


            {/* Aksiyonlar */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
              <Button
                onClick={() => navigate('/me/posts')}
                variant="outlined"
                size="large"
                sx={{ px: 4 }}
              >
                İptal
              </Button>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting || isOverLimit || createPostMutation.isPending}
                startIcon={
                  createPostMutation.isPending ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <SaveIcon />
                  )
                }
                sx={{
                  px: 4,
                  background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
                  },
                }}
              >
                {createPostMutation.isPending ? 'Yayınlanıyor...' : 'Yayınla'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};