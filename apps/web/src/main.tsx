import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { I18nProvider } from '@/components/I18nProvider';
import { store } from '@/store';
import { App } from './App';
import * as resources from '@/i18n/translations';
import { isDev } from '@/utils/isDev';
import './index.css';

const bootstrap = async () => {
  if (isDev()) {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }

  createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
      <I18nProvider resources={resources}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </I18nProvider>
    </Provider>
  );
};

bootstrap();
