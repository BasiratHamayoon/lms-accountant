import { createContext, useContext, useEffect, useState } from 'react';

const THEME_STORAGE_KEY = 'vite-ui-theme';

const ThemeProviderContext = createContext({
  theme: 'system',
  setTheme: () => null
});

function getEffectiveTheme(theme) {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return theme;
}

function applyThemeToDOM(theme) {
  const root = window.document.documentElement;
  const effective = getEffectiveTheme(theme);
  root.classList.remove('light', 'dark');
  root.classList.add(effective);
}

export function ThemeProvider({ children, defaultTheme = 'system', storageKey = THEME_STORAGE_KEY, ...props }) {
  const [theme, _setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey);
      const resolved = stored || defaultTheme;
      applyThemeToDOM(resolved);
      return resolved;
    }
    return defaultTheme;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    applyThemeToDOM(theme);

    const handleSystemThemeChange = () => {
      if (theme === 'system') {
        applyThemeToDOM('system');
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [theme]);

  const setTheme = (newTheme) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, newTheme);
      applyThemeToDOM(newTheme);
    }
    _setTheme(newTheme);
  };

  const value = {
    theme,
    setTheme
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};

export { THEME_STORAGE_KEY };