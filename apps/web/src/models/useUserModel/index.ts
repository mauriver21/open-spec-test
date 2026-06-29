import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/states';
import { setCredentials, logout as logoutAction } from '@/states/authState';
import { useUserApiClient } from '@/api-clients/useUserApiClient';

export const useUserModel = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state: RootState) => state.authState);
  const userApiClient = useUserApiClient();

  const selectUser = (state: RootState) => state.authState.user;
  const selectIsAuthenticated = (state: RootState) =>
    state.authState.isAuthenticated;

  const login = async (email: string, password: string) => {
    const data = await userApiClient.login(email, password);
    dispatch(
      setCredentials({
        user: { email: data.email },
        token: data.token,
      })
    );
    return data;
  };

  const logout = () => {
    dispatch(logoutAction());
  };

  return {
    authState,
    selectUser,
    selectIsAuthenticated,
    login,
    logout,
  };
};
