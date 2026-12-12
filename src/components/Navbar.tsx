import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { navigate } from '@/lib/router';
import { useTheme } from '@/lib/theme';

const links = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Products', route: 'products' },
  { label: 'Contact', route: 'contact' },
];

export default function Navbar({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  const go = (r: string) => () => navigate(r);
  const { theme } = useTheme();
  const night = theme === 'night';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand-500/10 bg-white/95 shadow-[0_12px_35px_-24px_rgba(79,45,168,0.45)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/90 backdrop-blur-md'
      }`}
    >
      <nav className="container-cubiks flex h-16 items-center justify-between sm:h-[72px]">
        <button
          onClick={go('home')}
          className="rounded-md focus:outline-none focus:ring-2 focus:ring-brand-400/60"
          aria-label="Cubiks home"
        >
          <Logo dark={night} />
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <button
              key={l.route}
              onClick={go(l.route)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400/60 ${
                route === l.route
                  ? 'bg-brand-500/10 text-brand-600'
                  : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={go('contact')} className="btn-primary hidden !px-6 !py-2.5 text-sm lg:inline-flex">
            Get your QR
            <ArrowRight size={16} />
          </button>
        </div>

        <button
          className="rounded-lg p-2 text-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400/60 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-brand-500/10 bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="container-cubiks flex flex-col gap-1 py-4">
            {links.map((l) => (
              <button
                key={l.route}
                onClick={go(l.route)}
                className={`rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                  route === l.route
                    ? 'bg-brand-500/10 text-brand-600'
                    : 'text-slate-700 hover:bg-brand-50'
                }`}
              >
                {l.label}
              </button>
            ))}
            <button onClick={go('contact')} className="btn-primary mt-3">
              Get your QR
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
