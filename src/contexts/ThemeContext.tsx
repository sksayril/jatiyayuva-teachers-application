import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'blue' | 'orange' | 'black' | 'purple';

interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryDark: string;
  gradientFrom: string;
  gradientTo: string;
  hoverFrom: string;
  hoverTo: string;
  text: string;
  bg: string;
  bgLight: string;
}

const themes: Record<Theme, ThemeColors> = {
  blue: {
    primary: 'blue-500',
    primaryDark: 'blue-600',
    primaryLight: 'blue-400',
    secondary: 'teal-500',
    secondaryDark: 'teal-600',
    gradientFrom: 'from-blue-500',
    gradientTo: 'to-teal-500',
    hoverFrom: 'from-blue-600',
    hoverTo: 'to-teal-600',
    text: 'text-blue-600',
    bg: 'bg-blue-50',
    bgLight: 'bg-blue-100',
  },
  orange: {
    primary: 'orange-500',
    primaryDark: 'orange-600',
    primaryLight: 'orange-400',
    secondary: 'amber-500',
    secondaryDark: 'amber-600',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-amber-500',
    hoverFrom: 'from-orange-600',
    hoverTo: 'to-amber-600',
    text: 'text-orange-600',
    bg: 'bg-orange-50',
    bgLight: 'bg-orange-100',
  },
  black: {
    primary: 'gray-800',
    primaryDark: 'gray-900',
    primaryLight: 'gray-700',
    secondary: 'gray-600',
    secondaryDark: 'gray-700',
    gradientFrom: 'from-gray-800',
    gradientTo: 'to-gray-600',
    hoverFrom: 'from-gray-900',
    hoverTo: 'to-gray-700',
    text: 'text-gray-800',
    bg: 'bg-gray-50',
    bgLight: 'bg-gray-100',
  },
  purple: {
    primary: 'purple-500',
    primaryDark: 'purple-600',
    primaryLight: 'purple-400',
    secondary: 'pink-500',
    secondaryDark: 'pink-600',
    gradientFrom: 'from-purple-500',
    gradientTo: 'to-pink-500',
    hoverFrom: 'from-purple-600',
    hoverTo: 'to-pink-600',
    text: 'text-purple-600',
    bg: 'bg-purple-50',
    bgLight: 'bg-purple-100',
  },
};

interface ThemeContextType {
  theme: Theme;
  colors: ThemeColors;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'jatiya_yuva_theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return (stored as Theme) || 'blue';
  });

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
  };

  const colors = themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, colors, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
