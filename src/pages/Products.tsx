import {
  ScanLine,
  ArrowRight,
  QrCode,
  Smartphone,
  MonitorSmartphone,
  Star,
  MessageCircle,
  Instagram,
  Facebook,
  UtensilsCrossed,
  CreditCard,
  BadgeCheck,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { navigate } from '@/lib/router';

const scanLinks = [
  { icon: Star, label: 'Google Reviews', color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { icon: MessageCircle, label: 'WhatsApp', color: 'text-teal-400', bg: 'bg-teal-400/10' },
  { icon: Instagram, label: 'Instagram', color: 'text-pink-400', bg: 'bg-pink-400/10' },
  { icon: Facebook, label: 'Facebook', color: 'text-sky-400', bg: 'bg-sky-400/10' },
  { icon: UtensilsCrossed, label: 'Digital Menu', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { icon: CreditCard, label: 'Payments', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { icon: BadgeCheck, label: 'Business Info', color: 'text-indigo-300', bg: 'bg-indigo-300/10' },
];

const products = [
  {
    id: 'qr',
    icon: QrCode,
    name: 'Cubiks QR',
    tagline: 'One code. Everything connected.',
    desc: 'Your Cubiks QR code is the heart of the platform. Placed at the counter, on tables, receipts or your storefront, it opens a single page where customers choose what to do next: review, chat, follow, browse, pay or check your details.',
    what: [
      'Single integrated QR code for the whole business',
      'Opens reviews, WhatsApp, socials, menu, payments and info',
      'No app or sign-up needed for customers',
      'Works printed, on screens and on packaging',
    ],
  },
  {
    id: 'card',
    icon: Smartphone,
    name: 'Digital Visiting Card',
    tagline: 'Your details, always in their pocket.',
    desc: 'A digital visiting card that replaces paper: your contact details, links and brand in one shareable page. Send it on WhatsApp, add it to your email signature or let people save it straight from your Cubiks QR.',
    what: [
      'Shareable digital card with your contacts and links',
      'Saves to the customer\'s phone in one tap',
      'Always up to date — change details anytime',
      'Carries your brand, colours and logo',
    ],
  },
  {
    id: 'profile',
    icon: MonitorSmartphone,
    name: 'Digital Business Profile',
    tagline: 'Your official home on the web.',
    desc: 'A digital profile page for your business: hours, location, contacts, photos and official information. Customers who look you up before visiting get everything accurate in one place — linked directly from your QR code.',
    what: [
      'Official business information page',
      'Hours, location, contacts and more',
      'Linked directly from your Cubiks QR',
      'Kept accurate without reprinting anything',
    ],
  },
];

export default function Products() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-brand-radial" aria-hidden="true" />
        <div className="container-cubiks relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="section-eyebrow">
                <ScanLine size={13} /> Products
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
                Three products. <span className="text-gradient">One identity.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
                Every Cubiks product shares the same idea: your customers reach everything
                with a single scan, and you keep everything in one place.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cubiks QR with scan links mockup */}
      <section className="pb-24">
        <div className="container-cubiks">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 60} variant={i % 2 === 0 ? 'left' : 'right'}>
              <div
                className={`glass mb-8 grid items-center gap-10 rounded-[2rem] p-8 sm:p-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <div className="inline-flex rounded-2xl bg-brand-gradient p-3.5 shadow-glow">
                    <p.icon size={26} className="text-white" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-white">{p.name}</h2>
                  <p className="mt-1.5 text-sm font-medium text-teal-400">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.what.map((w) => (
                      <li key={w} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                        {w}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => navigate('contact')} className="btn-primary mt-8">
                    Get {p.name} <ArrowRight size={16} />
                  </button>
                </div>

                {p.id === 'qr' ? (
                  <div className="mobile-flip-in mx-auto w-full max-w-sm rounded-3xl border border-ink-950/10 bg-ink-950 p-6 shadow-card">
                    <div className="rounded-2xl border border-white/10 bg-ink-850 p-5">
                      <p className="text-center font-display text-sm font-semibold text-white">
                        Aurora Café
                      </p>
                      <p className="mt-0.5 text-center text-[11px] text-slate-500">
                        Powered by Cubiks
                      </p>
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {scanLinks.map((l) => (
                          <div
                            key={l.label}
                            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-colors hover:bg-white/[0.07]"
                          >
                            <span className={`rounded-lg p-1.5 ${l.bg}`}>
                              <l.icon size={15} className={l.color} />
                            </span>
                            <span className="text-[11px] font-medium text-slate-200">
                              {l.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-center text-[11px] text-slate-500">
                      What customers see after scanning
                    </p>
                  </div>
                ) : p.id === 'card' ? (
                  <div className="mobile-flip-in mx-auto w-full max-w-sm">
                    <div className="rounded-3xl bg-brand-gradient-light p-[1.5px] shadow-glow">
                      <div className="rounded-3xl bg-ink-950 p-7">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="rounded-xl bg-brand-500/20 p-2">
                              <QrCode size={18} className="text-brand-300" />
                            </span>
                            <div>
                              <p className="font-display text-sm font-semibold text-white">
                                Aurora Café
                              </p>
                              <p className="text-[11px] text-slate-500">Owner, Maria Silva</p>
                            </div>
                          </div>
                          <QrCode size={26} className="text-teal-400" />
                        </div>
                        <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[12px] text-slate-300">
                          <p>+91 77390 73327</p>
                          <p>Info@cubiks.co.in</p>
                          <p>@cubiksindia on Instagram</p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-center text-[11px] text-slate-500">
                      Digital visiting card preview
                    </p>
                  </div>
                ) : (
                  <div className="mobile-flip-in mx-auto w-full max-w-sm rounded-3xl border border-ink-950/10 bg-ink-950 p-6 shadow-card">
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
                      <div className="h-24 bg-brand-gradient opacity-90" />
                      <div className="px-5 pb-6">
                        <div className="-mt-8 inline-flex rounded-2xl border border-white/15 bg-ink-900 p-3">
                          <QrCode size={22} className="text-brand-300" />
                        </div>
                        <p className="mt-3 font-display text-sm font-semibold text-white">
                          Aurora Café
                        </p>
                        <p className="text-[11px] text-teal-400">Open now · 8:00 – 22:00</p>
                        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400">
                          <span className="rounded-lg border border-white/10 py-2">Menu</span>
                          <span className="rounded-lg border border-white/10 py-2">Reviews</span>
                          <span className="rounded-lg border border-white/10 py-2">Contact</span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-center text-[11px] text-slate-500">
                      Digital business profile preview
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
