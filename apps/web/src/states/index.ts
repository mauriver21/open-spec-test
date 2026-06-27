import { combineReducers as combineStates } from '@reduxjs/toolkit';
import { normalizedEntitiesState } from 'react-redux-use-model';
import { appReducer } from './appState';

export const rootState = combineStates({
  normalizedEntitiesState,
  appState: appReducer,
});

export type RootState = ReturnType<typeof rootState>;
