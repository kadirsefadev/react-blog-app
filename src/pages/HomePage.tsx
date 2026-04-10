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
  Paper,
  CircularProgress,
  Alert,
  Fade,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  ArrowForward as ArrowForwardIcon,
  Article as ArticleIcon,
} from '@mui/icons-material';
import { usePosts } from '../hooks/usePosts';
import { AuthModal } from '../components/AuthModal';
import { useAuth } from '../contexts/AuthContext';

export const HomePage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: postsData, isLoading, error } = usePosts(page, 10);

  const handleReadMore = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      setShowAuthModal(true);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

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
    <Box>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => setShowAuthModal(false)}
      />

      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #9c27b0 100%)',
          color: 'white',
          py: 8,
          mb: 4,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Hoş Geldiniz
            </Typography>
            <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
              Düşüncelerin, deneyimlerin paylaşıldığı kişisel blog.
            </Typography>
          </Box>
        </Container>
      </Paper>

      {/* Posts Section */}
      <Container maxWidth="lg" sx={{ py: 4 }} id="posts-section">
        {postsData?.data.length === 0 ? (
          <Fade in timeout={1000}>
            <Box textAlign="center" py={8}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'primary.light',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <ArticleIcon sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                Henüz Yazı Yok
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
                İlk yazılarımı paylaşmaya hazırlanıyorum. Yakında burada güzel içerikler bulacaksınız.
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: 'primary.main',
                    borderRadius: '50%',
                    animation: 'pulse 2s infinite',
                  }}
                />
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: 'secondary.main',
                    borderRadius: '50%',
                    animation: 'pulse 2s infinite 0.2s',
                  }}
                />
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: 'info.main',
                    borderRadius: '50%',
                    animation: 'pulse 2s infinite 0.4s',
                  }}
                />
              </Box>
            </Box>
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
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {post.profiles?.display_name || 'Anonim'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                            <CalendarIcon sx={{ fontSize: 16, mr: 0.5 }} />
                            {formatDate(post.created_at)}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant="h6"
                        component={Link}
                        to={`/posts/${post.slug}`}
                        onClick={handleReadMore}
                        sx={{
                          fontWeight: 600,
                          textDecoration: 'none',
                          color: 'text.primary',
                          display: 'block',
                          mb: 2,
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        {post.title}
                      </Typography>

                      {post.summary && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            mb: 2,
                          }}
                        >
                          {post.summary}
                        </Typography>
                      )}
                    </CardContent>

                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        component={Link}
                        to={`/posts/${post.slug}`}
                        onClick={handleReadMore}
                        endIcon={<ArrowForwardIcon />}
                        sx={{ fontWeight: 600 }}
                      >
                        Devamını oku
                      </Button>
                    </CardActions>
                  </Card>
                </Fade>
              </Box>
            ))}
          </Box>
        )}

        {postsData?.hasMore && (
          <Box textAlign="center" mt={6}>
            <Button
              onClick={() => setPage(page + 1)}
              disabled={isLoading}
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} color="inherit" />
                  Yükleniyor...
                </Box>
              ) : (
                'Daha Fazla Yazı Yükle'
              )}
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};