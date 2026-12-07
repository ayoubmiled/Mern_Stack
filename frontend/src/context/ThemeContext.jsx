import React, { createContext, useState, useContext, useEffect } from 'react';

// [S6] STEP 1 - DECLARE: the context channel is created ONCE, outside any component
export const ThemeContext = createContext(null);

// [S6] STEP 2 - PROVIDE: a provider component that owns the shared state
export function ThemeProvider({ children }) {
  // Initial theme read from localStorage (persisted user preference)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  // Side effect: persist the theme on every change
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // Shared mutation function
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Everything inside "value" becomes available to all consumer components
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// [S6] STEP 4 - CONSUME: custom hook with a safety check against a missing provider
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a <ThemeProvider>');
  }
  return context; // { theme, toggleTheme }
}
