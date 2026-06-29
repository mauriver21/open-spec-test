import { httpClient } from '@/utils/httpClient';

export const useUserApiClient = () => {
  const login = async (email: string, password: string) => {
    const response = await httpClient.post('/api/auth/login', {
      email,
      password,
    });
    return response.data;
  };

  return {
    login,
  };
};
