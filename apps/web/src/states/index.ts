import { combineReducers as combineStates } from '@reduxjs/toolkit';
import { normalizedEntitiesState } from 'react-redux-use-model';
import { appReducer } from './appState';
import { authReducer } from './authState';

export const rootState = combineStates({
  normalizedEntitiesState,
  appState: appReducer,
  authState: authReducer,
});

export type RootState = ReturnType<typeof rootState>;
