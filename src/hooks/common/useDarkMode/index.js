import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'robert-portfolio-theme';

export function useDarkMode(defaultDark = false) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return defaultDark;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return defaultDark;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleDarkMode = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return { isDark, setIsDark, toggleDarkMode };
}

export default useDarkMode;
