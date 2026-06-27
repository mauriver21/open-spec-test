import { configureStore } from '@reduxjs/toolkit';
import { rootState } from './states';

export const store = configureStore({
  reducer: rootState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type AppDispatch = typeof store.dispatch;
