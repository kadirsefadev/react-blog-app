import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Tabs,
  Tab,
  Box,
  Typography,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Close as CloseIcon,
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Geçerli bir email adresi girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
});

const registerSchema = z.object({
  email: z.string().email('Geçerli bir email adresi girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
  displayName: z.string().min(2, 'İsim en az 2 karakter olmalı'),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'register';
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login',
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signIn, signUp } = useAuth();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const handleLogin = async (data: LoginForm) => {
    try {
      setIsLoading(true);
      setError(null);
      await signIn(data.email, data.password);
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Giriş yapılamadı');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegisterForm) => {
    try {
      setIsLoading(true);
      setError(null);
      await signUp(data.email, data.password, data.displayName);
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kayıt oluşturulamadı');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: 'login' | 'register') => {
    setActiveTab(newValue);
    setError(null);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, minHeight: 500 }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              {activeTab === 'login' ? 'Hoş Geldiniz' : 'Hesap Oluştur'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {activeTab === 'login' ? 'Hesabınıza giriş yapın' : 'Yeni hesabınızı oluşturun'}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ px: 3 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} centered>
            <Tab
              label="Giriş Yap"
              value="login"
              icon={<LoginIcon />}
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 600 }}
            />
            <Tab
              label="Kayıt Ol"
              value="register"
              icon={<PersonAddIcon />}
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 600 }}
            />
          </Tabs>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Login Form */}
        {activeTab === 'login' && (
          <Box component="form" onSubmit={loginForm.handleSubmit(handleLogin)}>
            <TextField
              {...loginForm.register('email')}
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              error={!!loginForm.formState.errors.email}
              helperText={loginForm.formState.errors.email?.message}
              sx={{ mb: 2 }}
            />

            <TextField
              {...loginForm.register('password')}
              fullWidth
              label="Şifre"
              type={showPassword ? 'text' : 'password'}
              margin="normal"
              error={!!loginForm.formState.errors.password}
              helperText={loginForm.formState.errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{
                py: 1.5,
                mb: 2,
                background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} color="inherit" />
                  Giriş yapılıyor...
                </Box>
              ) : (
                'Giriş Yap'
              )}
            </Button>
          </Box>
        )}

        {/* Kayıt Ol Form */}
        {activeTab === 'register' && (
          <Box component="form" onSubmit={registerForm.handleSubmit(handleRegister)}>
            <TextField
              {...registerForm.register('displayName')}
              fullWidth
              label="İsim"
              margin="normal"
              error={!!registerForm.formState.errors.displayName}
              helperText={registerForm.formState.errors.displayName?.message}
              sx={{ mb: 2 }}
            />

            <TextField
              {...registerForm.register('email')}
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              error={!!registerForm.formState.errors.email}
              helperText={registerForm.formState.errors.email?.message}
              sx={{ mb: 2 }}
            />

            <TextField
              {...registerForm.register('password')}
              fullWidth
              label="Şifre"
              type={showPassword ? 'text' : 'password'}
              margin="normal"
              error={!!registerForm.formState.errors.password}
              helperText={registerForm.formState.errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{
                py: 1.5,
                mb: 2,
                background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} color="inherit" />
                  Kayıt oluşturuluyor...
                </Box>
              ) : (
                'Kayıt Ol'
              )}
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};