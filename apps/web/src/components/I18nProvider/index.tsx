import React, { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useAppModel } from '@/models/useAppModel';
import { I18nextProvider } from 'react-i18next';
import i18n, { Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';

export interface I18nProviderProps {
  children?: React.ReactNode;
  resources: Resource;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({
  children,
  resources,
}) => {
  const appModel = useAppModel();
  const appState = useSelector(appModel.selectAppState);

  // Initialize the shared i18n instance directly with the translation resources
  const i18nInstance = useMemo(() => {
    i18n.use(initReactI18next).init({
      resources,
      lng: appState.selectedLang || 'en',
      fallbackLng: 'en',
      defaultNS: 'common',
      interpolation: {
        escapeValue: false, // React already escapes values
      },
    });
    return i18n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync language selection from Redux store with the i18n instance
  useEffect(() => {
    if (
      appState.selectedLang &&
      i18nInstance.language !== appState.selectedLang
    ) {
      i18nInstance.changeLanguage(appState.selectedLang);
    }
  }, [appState.selectedLang, i18nInstance]);

  return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
};
