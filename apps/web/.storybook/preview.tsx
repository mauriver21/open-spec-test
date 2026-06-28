import React from 'react';
import type { Preview } from '@storybook/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../src/components/ThemeProvider';
import { I18nProvider } from '../src/components/I18nProvider';
import { normalizedEntitiesState } from 'react-redux-use-model';
import * as resources from '../src/i18n/translations';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'default',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'default', title: 'Default Blue' },
          { value: 'ocean', title: 'Ocean Teal' },
          { value: 'sunset', title: 'Sunset Orange' },
          { value: 'win11', title: 'Windows 11' },
          { value: 'tahoe', title: 'macOS Tahoe' },
        ],
      },
    },
    mode: {
      name: 'Mode',
      description: 'Global color mode for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light Mode' },
          { value: 'dark', title: 'Dark Mode' },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const activeTheme = (context.globals.theme || 'default') as
        | 'default'
        | 'ocean'
        | 'sunset'
        | 'win11'
        | 'tahoe';
      const activeMode = (context.globals.mode || 'light') as 'light' | 'dark';

      const store = configureStore({
        reducer: {
          normalizedEntitiesState,
          appState: () => ({
            selectedLang: 'en',
            theme: activeTheme,
            mode: activeMode,
          }),
        },
      });

      return (
        <Provider store={store}>
          <I18nProvider resources={resources}>
            <ThemeProvider>
              <BrowserRouter>
                <Story />
              </BrowserRouter>
            </ThemeProvider>
          </I18nProvider>
        </Provider>
      );
    },
  ],
};

export default preview;
