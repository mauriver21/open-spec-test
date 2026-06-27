import React from 'react';
import type { Preview } from '@storybook/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../src/components/ThemeProvider';
import { normalizedEntitiesState } from 'react-redux-use-model';

const mockStore = configureStore({
  reducer: {
    normalizedEntitiesState,
    appState: (state = { selectedLang: 'en', theme: 'default', mode: 'light' }) => state,
  },
});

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
  decorators: [
    (Story) => (
      <Provider store={mockStore}>
        <ThemeProvider>
          <BrowserRouter>
            <Story />
          </BrowserRouter>
        </ThemeProvider>
      </Provider>
    ),
  ],
};

export default preview;
