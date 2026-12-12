import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'day' | 'night';

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: 'day',
  toggle: () => {},
});

function getInitial(): Theme {
  const saved = localStorage.getItem('cubiks-theme');
  if (saved === 'day' || saved === 'night') return saved;
  return 'day';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-night', theme === 'night');
    localStorage.setItem('cubiks-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{ theme, toggle: () => setTheme((t) => (t === 'day' ? 'night' : 'day')) }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
