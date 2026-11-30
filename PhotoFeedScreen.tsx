import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'auto';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

function getTimeBasedTheme(): ResolvedTheme {
  const hour = new Date().getHours();
  // Dark mode from 6 PM to 7 AM (18:00 to 07:00)
  return (hour >= 18 || hour < 7) ? 'dark' : 'light';
}

function getStoredTheme(): Theme {
  if (typeof window !== 'undefined') {
    return (localStorage.getItem('razzi-theme') as Theme) || 'auto';
  }
  return 'auto';
}

function setStoredTheme(theme: Theme) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('razzi-theme', theme);
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('auto');
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('dark');

  useEffect(() => {
    // Initialize theme from localStorage
    const storedTheme = getStoredTheme();
    setThemeState(storedTheme);
  }, []);

  useEffect(() => {
    const resolveTheme = () => {
      if (theme === 'auto') {
        return getTimeBasedTheme();
      }
      return theme as ResolvedTheme;
    };

    const newResolvedTheme = resolveTheme();
    setResolvedTheme(newResolvedTheme);

    // Apply theme to document
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(newResolvedTheme);

    // Set data attribute for CSS
    root.setAttribute('data-theme', newResolvedTheme);
  }, [theme]);

  useEffect(() => {
    // Set up interval to check time-based theme changes
    if (theme === 'auto') {
      const interval = setInterval(() => {
        const timeBasedTheme = getTimeBasedTheme();
        if (timeBasedTheme !== resolvedTheme) {
          setResolvedTheme(timeBasedTheme);
          const root = document.documentElement;
          root.classList.remove('light', 'dark');
          root.classList.add(timeBasedTheme);
          root.setAttribute('data-theme', timeBasedTheme);
        }
      }, 60000); // Check every minute

      return () => clearInterval(interval);
    }
  }, [theme, resolvedTheme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    setStoredTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}