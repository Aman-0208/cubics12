import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import { navigate } from '@/lib/router';
import { useTheme } from '@/lib/theme';

const columns: { title: string; items: { label: string; route: string }[] }[] = [
  {
    title: 'Company',
    items: [
      { label: 'About Us', route: 'about' },
      { label: 'Services', route: 'services' },
      { label: 'Products', route: 'products' },
      { label: 'Contact', route: 'contact' },
    ],
  },
];

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className="border-t border-brand-500/10 bg-white/85">
      <div className="container-cubiks grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo dark={theme === 'night'} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Scan • Tap • Go — one integrated QR code connecting your customers to
            everything your business offers, from reviews to payments.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-400">
            <a href="tel:+917739073327" className="inline-flex items-center gap-2 transition-colors hover:text-brand-600">
              <Phone size={15} className="text-brand-400" /> +91 77390 73327
            </a>
            <a href="mailto:Info@cubiks.co.in" className="inline-flex items-center gap-2 transition-colors hover:text-brand-600">
              <Mail size={15} className="text-brand-400" /> Info@cubiks.co.in
            </a>
            <a
              href="https://instagram.com/cubiksindia"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-brand-600"
            >
              <Instagram size={15} className="text-pink-500" /> @cubiksindia
            </a>
            <a href="https://wa.me/917739073327" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-teal-600">
              <MessageCircle size={15} className="text-teal-400" /> Chat on WhatsApp
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-brand-400" /> Serving businesses everywhere
            </span>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.items.map((item) => (
                <li key={item.route}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-sm text-slate-300 transition-colors hover:text-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400/60 rounded"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Take the first step
          </h4>
          <p className="mt-4 text-sm text-slate-400">
            Get a Cubiks QR code set up for your business today.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="btn-primary mt-5 !px-6 !py-2.5 text-sm"
          >
            Get in touch
          </button>
        </div>
      </div>

      <div className="border-t border-brand-500/10">
        <div className="container-cubiks flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Cubiks. All rights reserved.</span>
          <span>Scan • Tap • Go</span>
        </div>
      </div>
    </footer>
  );
}
