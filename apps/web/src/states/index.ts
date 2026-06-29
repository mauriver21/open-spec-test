import { combineReducers as combineStates, Action } from '@reduxjs/toolkit';
import { normalizedEntitiesState } from 'react-redux-use-model';
import { appReducer } from './appState';
import { authReducer } from './authState';
import { AuthState } from '@/interfaces/AuthState';

const baseRootState = combineStates({
  normalizedEntitiesState,
  appState: appReducer,
  authState: authReducer,
});

export const rootState = (
  state: ReturnType<typeof baseRootState> | undefined,
  action: Action
) => {
  if (action.type === 'authState/logout') {
    state = state
      ? {
          ...state,
          authState: undefined as unknown as AuthState,
        }
      : undefined;
  }
  return baseRootState(state, action);
};

export type RootState = ReturnType<typeof baseRootState>;
