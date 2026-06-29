import { configureStore } from '@reduxjs/toolkit';
import { rootState, RootState } from './states';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  PersistConfig,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Fallback for bundlers that resolve the default export of redux-persist/lib/storage nested under .default
// Fallback for bundlers that resolve the default export of redux-persist/lib/storage nested under .default
const storageEngine =
  (storage as unknown as { default: typeof storage }).default || storage;

const persistConfig: PersistConfig<RootState> = {
  key: 'root',
  storage: storageEngine,
  whitelist: ['authState', 'appState'],
};

const persistedReducer = (
  persistReducer as unknown as (
    config: PersistConfig<RootState>,
    reducer: typeof rootState
  ) => typeof rootState
)(persistConfig, rootState);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
