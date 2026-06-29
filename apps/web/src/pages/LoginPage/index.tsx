import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  IconButton,
  Link,
  Divider,
} from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';
import { useUserModel } from '@/models/useUserModel';

const GOOGLE_COLORS = {
  blue: '#4285F4',
  green: '#34A853',
  yellow: '#FBBC05',
  red: '#EA4335',
};

const FACEBOOK_BRAND_COLOR = '#1877F2';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const theme = useTheme();
  const { authState, login } = useUserModel();
  const { isAuthenticated } = authState;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect immediately
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(t('login.errors.fillFields'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      const axiosError = err as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };
      if (axiosError.response?.data?.message) {
        setError(axiosError.response.data.message);
      } else {
        setError(t('login.errors.connectionFailed'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        background: (theme) =>
          `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.4)} 0%, ${alpha(theme.palette.primary.light, 0.1)} 50%, ${theme.palette.background.default} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        px: 2,
      }}
    >
      {/* Top Left Ebolt Logo */}
      <Box
        sx={{
          position: 'absolute',
          top: 32,
          left: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        {/* Custom Ebolt Icon */}
        <Box
          sx={{
            width: 28,
            height: 28,
            bgcolor: (theme) => theme.palette.text.primary,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={theme.palette.background.paper}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3z" />
          </svg>
        </Box>
        <Typography
          sx={{
            fontWeight: 800,
            color: (theme) => theme.palette.text.primary,
            fontSize: '1.1rem',
            letterSpacing: '-0.02em',
          }}
        >
          {t('login.brandName')}
        </Typography>
      </Box>

      {/* Main Glassmorphic Form Card */}
      <Card
        sx={{
          width: '100%',
          maxWidth: 420,
          borderRadius: '24px',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          backgroundColor: (theme) => alpha(theme.palette.background.paper, 0.45),
          border: (theme) => `1px solid ${alpha(theme.palette.background.paper, 0.5)}`,
          boxShadow: (theme) => `0 20px 40px ${alpha(theme.palette.common.black, 0.06)}`,
          p: 3,
        }}
      >
        <CardContent
          sx={{
            p: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Header Icon */}
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: (theme) => theme.palette.background.paper,
              borderRadius: '12px',
              border: (theme) => `1px solid ${theme.palette.divider}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.common.black, 0.03)}`,
              mb: 3,
            }}
          >
            {/* Sign In ->] Arrow SVG */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={theme.palette.text.primary}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: (theme) => theme.palette.text.primary,
              mb: 0.5,
              textAlign: 'center',
            }}
          >
            {t('login.title')}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 4,
              textAlign: 'center',
              maxWidth: 300,
              fontSize: '0.85rem',
            }}
          >
            {t('login.subtitle')}
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleLogin} sx={{ width: '100%' }}>
            {error && (
              <Typography
                variant="caption"
                color="error"
                sx={{ display: 'block', mb: 2, fontWeight: 500 }}
              >
                {error}
              </Typography>
            )}

            <Stack spacing={2.5}>
              {/* Email */}
              <TextField
                placeholder={t('login.emailPlaceholder') ?? 'Email'}
                variant="outlined"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ mr: 1.5 }}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={theme.palette.text.secondary}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </InputAdornment>
                    ),
                    sx: {
                      bgcolor: (theme) => alpha(theme.palette.background.paper, 0.45),
                      borderRadius: '12px',
                      '& fieldset': { border: 'none' },
                      '&:hover fieldset': { border: 'none' },
                      '&.Mui-focused fieldset': {
                        border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.5)}`,
                      },
                    },
                  },
                }}
              />

              {/* Password */}
              <Box>
                <TextField
                  placeholder={t('login.passwordPlaceholder') ?? 'Password'}
                  type={showPassword ? 'text' : 'password'}
                  variant="outlined"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start" sx={{ mr: 1.5 }}>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={theme.palette.text.secondary}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect
                              x="3"
                              y="11"
                              width="18"
                              height="11"
                              rx="2"
                              ry="2"
                            />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={theme.palette.text.secondary}
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            ) : (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={theme.palette.text.secondary}
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                <line x1="1" y1="1" x2="23" y2="23" />
                              </svg>
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                      sx: {
                        bgcolor: (theme) => alpha(theme.palette.background.paper, 0.45),
                        borderRadius: '12px',
                        '& fieldset': { border: 'none' },
                        '&:hover fieldset': { border: 'none' },
                        '&.Mui-focused fieldset': {
                          border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.5)}`,
                        },
                      },
                    },
                  }}
                />
                <Box
                  sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}
                >
                  <Link
                    href="#"
                    sx={{
                      color: (theme) => theme.palette.text.primary,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    {t('login.forgotPassword')}
                  </Link>
                </Box>
              </Box>

              {/* Get Started Button */}
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                  bgcolor: (theme) => theme.palette.primary.main,
                  color: (theme) => theme.palette.primary.contrastText,
                  py: 1.5,
                  borderRadius: '12px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: (theme) => theme.palette.primary.dark,
                    boxShadow: 'none',
                  },
                }}
              >
                {loading ? t('login.pleaseWait') : t('login.getStarted')}
              </Button>
            </Stack>
          </Box>

          {/* Social login divider */}
          <Box
            sx={{ width: '100%', my: 3, display: 'flex', alignItems: 'center' }}
          >
            <Divider sx={{ flex: 1, opacity: 0.5 }} />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mx: 2, fontSize: '0.75rem' }}
            >
              {t('login.orSignInWith')}
            </Typography>
            <Divider sx={{ flex: 1, opacity: 0.5 }} />
          </Box>

          {/* Social Provider Buttons */}
          <Stack direction="row" spacing={1.5} sx={{ width: '100%' }}>
            {/* Google */}
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: '10px',
                borderColor: (theme) => theme.palette.divider,
                bgcolor: (theme) => theme.palette.background.paper,
                py: 1,
                minWidth: 0,
                '&:hover': {
                  borderColor: (theme) => alpha(theme.palette.text.primary, 0.15),
                  bgcolor: (theme) => theme.palette.action.hover,
                },
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill={GOOGLE_COLORS.blue}
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.1.1.28 2.58l-3.3 2.56 2.58 2c1.92-1.78 3.02-4.4 3.02-7.46z"
                />
                <path
                  fill={GOOGLE_COLORS.green}
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.3-2.56c-.92.62-2.1 1-3.63 1-2.79 0-5.15-1.89-6-4.44l-3.41 2.64C5.55 21.6 8.52 24 12 24z"
                />
                <path
                  fill={GOOGLE_COLORS.yellow}
                  d="M6 14.09a7.22 7.22 0 0 1 0-4.18L2.59 7.27A11.95 11.95 0 0 0 1.2 12c0 1.69.35 3.32.99 4.82l3.81-2.93z"
                />
                <path
                  fill={GOOGLE_COLORS.red}
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 8.52 0 5.55 2.4 3.59 6.27l3.41 2.64c.85-2.55 3.21-4.44 6-4.44z"
                />
              </svg>
            </Button>

            {/* Facebook */}
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: '10px',
                borderColor: (theme) => theme.palette.divider,
                bgcolor: (theme) => theme.palette.background.paper,
                py: 1,
                minWidth: 0,
                '&:hover': {
                  borderColor: (theme) => alpha(theme.palette.text.primary, 0.15),
                  bgcolor: (theme) => theme.palette.action.hover,
                },
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={FACEBOOK_BRAND_COLOR}>
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </Button>

            {/* Apple */}
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: '10px',
                borderColor: (theme) => theme.palette.divider,
                bgcolor: (theme) => theme.palette.background.paper,
                py: 1,
                minWidth: 0,
                '&:hover': {
                  borderColor: (theme) => alpha(theme.palette.text.primary, 0.15),
                  bgcolor: (theme) => theme.palette.action.hover,
                },
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={theme.palette.text.primary}>
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.51-.62.73-1.16 1.87-1.01 2.98 1.11.09 2.27-.58 2.96-1.43" />
              </svg>
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};
