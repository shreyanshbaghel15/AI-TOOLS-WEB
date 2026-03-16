import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'dark' | 'neon';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('sf_theme') as Theme) || 'dark';
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('sf_sound') !== 'false';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'neon') {
      document.documentElement.classList.add('theme-neon');
    } else {
      document.documentElement.classList.remove('theme-neon');
    }
    localStorage.setItem('sf_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sf_sound', String(soundEnabled));
  }, [soundEnabled]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'neon' : 'dark');
  const toggleSound = () => setSoundEnabled(s => !s);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, soundEnabled, toggleSound }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
