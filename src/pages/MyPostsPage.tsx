import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Paper,
  Fade,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Article as ArticleIcon,
} from '@mui/icons-material';
import { useUserPosts, useDeletePost } from '../hooks/usePosts';
import { useAuth } from '../contexts/AuthContext';

export const MyPostsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const { data: postsData, isLoading, error } = useUserPosts(user?.id || '', page, 10);
  const deletePostMutation = useDeletePost();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDelete = async (postId: string) => {
    try {
      await deletePostMutation.mutateAsync(postId);
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Post silme hatası:', error);
    }
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          Bu sayfaya erişmek için giriş yapmanız gerekiyor.
        </Alert>
      </Container>
    );
  }

  if (isLoading && page === 1) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Postlar yüklenirken bir hata oluştu.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <ArticleIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Benim Postlarım
          </Typography>
        </Box>
        <Button
          component={Link}
          to="/create"
          variant="contained"
          startIcon={<AddIcon />}
          size="large"
          sx={{
            px: 3,
            background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
            '&:hover': {
              background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
            },
          }}
        >
          Yeni Post
        </Button>
      </Box>

      {/* Posts List */}
      {postsData?.data.length === 0 ? (
        <Fade in timeout={1000}>
          <Paper sx={{ p: 6, textAlign: 'center', bgcolor: 'grey.50' }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.light', mx: 'auto', mb: 3 }}>
              <ArticleIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              Henüz post yok
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              İlk postunuzu oluşturmak için yukarıdaki butona tıklayın.
            </Typography>
            <Button
              component={Link}
              to="/create"
              variant="contained"
              startIcon={<AddIcon />}
              size="large"
              sx={{
                px: 4,
                background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
                },
              }}
            >
              İlk Postumu Oluştur
            </Button>
          </Paper>
        </Fade>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
          {postsData?.data.map((post) => (
            <Box key={post.id}>
              <Fade in timeout={600}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: 'primary.main', 
                          mr: 2, 
                          width: 40, 
                          height: 40,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease-in-out',
                          '&:hover': {
                            transform: 'scale(1.1)',
                            boxShadow: 2,
                          }
                        }}
                        onClick={() => navigate('/profile')}
                      >
                        <PersonIcon />
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {post.profiles?.display_name || 'Anonim'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                          <CalendarIcon sx={{ fontSize: 16, mr: 0.5 }} />
                          {formatDate(post.created_at)}
                        </Typography>
                      </Box>
                      <Chip
                        label={post.status === 'published' ? 'Yayında' : 'Taslak'}
                        color={post.status === 'published' ? 'success' : 'default'}
                        size="small"
                      />
                    </Box>

                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, lineHeight: 1.3 }}>
                      {post.title}
                    </Typography>

                    {post.summary && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          mb: 2,
                        }}
                      >
                        {post.summary}
                      </Typography>
                    )}

                    {post.updated_at !== post.created_at && (
                      <Typography variant="caption" color="text.secondary">
                        Güncellendi: {formatDate(post.updated_at)}
                      </Typography>
                    )}
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between' }}>
                    <Box>
                      <IconButton
                        component={Link}
                        to={`/posts/${post.slug}`}
                        size="small"
                        color="primary"
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        component={Link}
                        to={`/posts/${post.id}/edit`}
                        size="small"
                        color="secondary"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => setDeleteConfirm(post.id)}
                        size="small"
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </CardActions>
                </Card>
              </Fade>
            </Box>
          ))}
        </Box>
      )}

      {/* Load More */}
      {postsData?.hasMore && (
        <Box textAlign="center" mt={4}>
          <Button
            onClick={() => setPage(page + 1)}
            disabled={isLoading}
            variant="outlined"
            size="large"
            sx={{ px: 4 }}
          >
            {isLoading ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={20} />
                Yükleniyor...
              </Box>
            ) : (
              'Daha fazla yükle'
            )}
          </Button>
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteConfirm)}
        onClose={() => setDeleteConfirm(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Postu silmek istediğinizden emin misiniz?</DialogTitle>
        <DialogContent>
          <Typography>
            Bu işlem geri alınamaz. Post kalıcı olarak silinecektir.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirm(null)}>
            İptal
          </Button>
          <Button
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            disabled={deletePostMutation.isPending}
            color="error"
            variant="contained"
          >
            {deletePostMutation.isPending ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={16} color="inherit" />
                Siliniyor...
              </Box>
            ) : (
              'Sil'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};