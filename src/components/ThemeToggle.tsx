import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isNight = theme === 'night';

  return (
    <button
      onClick={toggle}
      aria-label={isNight ? 'Switch to day mode' : 'Switch to night mode'}
      aria-pressed={isNight}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-500/20 bg-brand-50 text-brand-600 transition-all duration-300 hover:border-brand-400/60 hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400/60 ${className}`}
    >
      <span className="relative block h-[18px] w-[18px]">
        <Sun
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isNight ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
        />
        <Moon
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isNight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
        />
      </span>
    </button>
  );
}
