import React, { useState, useEffect } from 'react';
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
} from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';
import { useForm, Controller } from 'react-hook-form';
import { useUserModel } from '@/models/useUserModel';
import { EboltIcon } from '@/assets/icons/EboltIcon';
import { SignInIcon } from '@/assets/icons/SignInIcon';
import { EmailIcon } from '@/assets/icons/EmailIcon';
import { LockIcon } from '@/assets/icons/LockIcon';
import { EyeIcon } from '@/assets/icons/EyeIcon';
import { EyeOffIcon } from '@/assets/icons/EyeOffIcon';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLoginSchema } from '@/form-schemas/useLoginSchema';
import { LoginFormInputs } from '@/interfaces/LoginFormInputs';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const theme = useTheme();
  const { authState, login } = useUserModel();
  const { isAuthenticated } = authState;

  const loginSchema = useLoginSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect immediately
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: LoginFormInputs) => {
    setLoading(true);
    setError('');

    try {
      await login(data.email, data.password);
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
          <EboltIcon stroke={theme.palette.background.paper} />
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
          backgroundColor: (theme) =>
            alpha(theme.palette.background.paper, 0.45),
          border: (theme) =>
            `1px solid ${alpha(theme.palette.background.paper, 0.5)}`,
          boxShadow: (theme) =>
            `0 20px 40px ${alpha(theme.palette.common.black, 0.06)}`,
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
              boxShadow: (theme) =>
                `0 4px 12px ${alpha(theme.palette.common.black, 0.03)}`,
              mb: 3,
            }}
          >
            {/* Sign In ->] Arrow SVG */}
            <SignInIcon stroke={theme.palette.text.primary} />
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
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ width: '100%' }}
          >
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
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    placeholder={t('login.emailPlaceholder') ?? 'Email'}
                    variant="outlined"
                    fullWidth
                    error={Boolean(errors.email)}
                    helperText={errors.email?.message}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start" sx={{ mr: 1.5 }}>
                            <EmailIcon stroke={theme.palette.text.secondary} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                )}
              />

              {/* Password */}
              <Box>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      placeholder={t('login.passwordPlaceholder') ?? 'Password'}
                      type={showPassword ? 'text' : 'password'}
                      variant="outlined"
                      fullWidth
                      error={Boolean(errors.password)}
                      helperText={errors.password?.message}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start" sx={{ mr: 1.5 }}>
                              <LockIcon stroke={theme.palette.text.secondary} />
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
                                  <EyeIcon
                                    stroke={theme.palette.text.secondary}
                                  />
                                ) : (
                                  <EyeOffIcon
                                    stroke={theme.palette.text.secondary}
                                  />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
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
        </CardContent>
      </Card>
    </Box>
  );
};
