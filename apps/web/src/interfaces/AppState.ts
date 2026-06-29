import { ThemeType } from './ThemeType';
import { ThemeMode } from './ThemeMode';

export interface AppState {
  selectedLang: string;
  theme: ThemeType;
  mode: ThemeMode;
}
