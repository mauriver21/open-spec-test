import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ThemeType } from '@/interfaces/ThemeType';
import { ThemeMode } from '@/interfaces/ThemeMode';
import { AppState } from '@/interfaces/AppState';

const initialState: AppState = {
  selectedLang: 'en',
  theme: 'tahoe',
  mode: 'dark',
};

const appSlice = createSlice({
  name: 'appState',
  initialState,
  reducers: {
    setSelectedLang(state, action: PayloadAction<string>) {
      state.selectedLang = action.payload;
    },
    setTheme(state, action: PayloadAction<ThemeType>) {
      state.theme = action.payload;
    },
    setMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
  },
});

export const { setSelectedLang, setTheme, setMode } = appSlice.actions;
export const appReducer = appSlice.reducer;
