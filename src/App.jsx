import { RouterProvider } from 'react-router-dom';
import routes from './routes';
import { ThemeProvider } from '@hooks/themeProvider';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { Toaster } from '@maincomponents/components/ui/sonner';
import AuthLoader from '@utils/authLoader';

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <AuthLoader>
          <RouterProvider router={routes} />
        </AuthLoader>
        <Toaster />
      </ThemeProvider>
    </I18nextProvider>
  );
}

export default App;