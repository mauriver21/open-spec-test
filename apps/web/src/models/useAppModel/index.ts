import { useDispatch } from 'react-redux';
import { RootState } from '@/states';
import { setSelectedLang, setTheme, setMode } from '@/states/appState';

export const useAppModel = () => {
  const dispatch = useDispatch();

  const selectAppState = (state: RootState) => state.appState;

  const changeLanguage = (lang: string) => {
    dispatch(setSelectedLang(lang));
  };

  const changeTheme = (themeName: 'default' | 'ocean' | 'sunset' | 'win11') => {
    dispatch(setTheme(themeName));
  };

  const changeMode = (themeMode: 'light' | 'dark') => {
    dispatch(setMode(themeMode));
  };

  return {
    selectAppState,
    changeLanguage,
    changeTheme,
    changeMode,
  };
};
