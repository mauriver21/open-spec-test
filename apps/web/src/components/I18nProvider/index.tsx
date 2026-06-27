import React from 'react';
import { useSelector } from 'react-redux';
import { useAppModel } from '@/models/useAppModel';
import { I18nProvider as BaseI18nProvider } from 'reactjs-ui-core';
import { Resource } from 'i18next';

export interface I18nProviderProps {
  children?: React.ReactNode;
  resources: Resource;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children, resources }) => {
  const appModel = useAppModel();
  const appState = useSelector(appModel.selectAppState);

  return (
    <BaseI18nProvider
      language={appState.selectedLang}
      resources={resources}
    >
      {children}
    </BaseI18nProvider>
  );
};
