import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Avatar,
  CircularProgress,
  Paper,
  Breadcrumbs,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  ArrowBack as ArrowBackIcon,
  Article as ArticleIcon,
} from '@mui/icons-material';
import { usePost } from '../hooks/usePosts';
import { AuthModal } from '../components/AuthModal';
import { useAuth } from '../contexts/AuthContext';

export const PostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();
  const { data: post, isLoading, error } = usePost(slug!);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error || !post) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box textAlign="center">
          <Avatar sx={{ width: 80, height: 80, bgcolor: 'error.light', mx: 'auto', mb: 3 }}>
            <ArticleIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            Post bulunamadı
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Aradığınız post mevcut değil veya silinmiş olabilir.
          </Typography>
          <Button
            component={Link}
            to="/"
            startIcon={<ArrowBackIcon />}
            variant="contained"
            size="large"
          >
            Ana sayfaya dön
          </Button>
        </Box>
      </Container>
    );
  }

  const handleReadMore = () => {
    if (!user) {
      setShowAuthModal(true);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => setShowAuthModal(false)}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Button
          component={Link}
          to="/"
          startIcon={<ArrowBackIcon />}
          sx={{ textTransform: 'none' }}
        >
          Ana sayfa
        </Button>
        <Typography color="text.primary">Post Detayı</Typography>
      </Breadcrumbs>

      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          {/* Author Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar 
              sx={{ 
                bgcolor: 'primary.main', 
                mr: 2, 
                width: 48, 
                height: 48,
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
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {post.profiles?.display_name || 'Anonim'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                <CalendarIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {formatDate(post.created_at)}
              </Typography>
            </Box>
          </Box>

          {/* Title */}
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
            {post.title}
          </Typography>

          {/* Summary */}
          {post.summary && (
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
              {post.summary}
            </Typography>
          )}

          {/* Content */}
          {user ? (
            <Paper
              sx={{
                p: 3,
                bgcolor: 'grey.50',
                border: '1px solid',
                borderColor: 'grey.200',
                borderRadius: 2,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.8,
                  fontSize: '1.1rem',
                }}
              >
                {post.content}
              </Typography>
            </Paper>
          ) : (
            <Paper
              sx={{
                p: 4,
                textAlign: 'center',
                bgcolor: 'primary.light',
                color: 'primary.contrastText',
                borderRadius: 2,
              }}
            >
              <ArticleIcon sx={{ fontSize: 48, mb: 2 }} />
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Tam içeriği okumak için giriş yapın
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                Bu postun tam içeriğini görmek için üye olmanız gerekiyor.
              </Typography>
              <Button
                onClick={handleReadMore}
                variant="contained"
                size="large"
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'grey.100' },
                  px: 4,
                }}
              >
                Giriş Yap / Kayıt Ol
              </Button>
            </Paper>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};