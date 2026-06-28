import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AppState {
  selectedLang: string;
  theme: 'default' | 'ocean' | 'sunset' | 'win11';
  mode: 'light' | 'dark';
}

const initialState: AppState = {
  selectedLang: 'en',
  theme: 'default',
  mode: 'light',
};

const appSlice = createSlice({
  name: 'appState',
  initialState,
  reducers: {
    setSelectedLang(state, action: PayloadAction<string>) {
      state.selectedLang = action.payload;
    },
    setTheme(state, action: PayloadAction<'default' | 'ocean' | 'sunset' | 'win11'>) {
      state.theme = action.payload;
    },
    setMode(state, action: PayloadAction<'light' | 'dark'>) {
      state.mode = action.payload;
    },
  },
});

export const { setSelectedLang, setTheme, setMode } = appSlice.actions;
export const appReducer = appSlice.reducer;
