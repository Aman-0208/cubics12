import { useEffect, useRef, useState } from 'react';
import {
  Star,
  MessageCircle,
  BadgeCheck,
  Smartphone,
  MousePointerClick,
  PartyPopper,
  ArrowRight,
  ScanLine,
  TrendingUp,
  ShieldCheck,
  Clock,
  QrCode,
  ChevronDown,
  Sparkles,
  MonitorSmartphone,
} from 'lucide-react';
import { Reveal, Parallax } from '@/components/Reveal';
import Tilt from '@/components/Tilt';
import CtaBand from '@/components/CtaBand';
import ContactForm from '@/components/ContactForm';
import { navigate } from '@/lib/router';

const services = [
  {
    icon: TrendingUp,
    title: 'AI Review Tracking & Follow-ups',
    desc: 'AI monitors your Google review activity and sends automated WhatsApp follow-ups, so more happy customers actually leave reviews.',
  },
  {
    icon: ShieldCheck,
    title: 'Feedback Collection',
    desc: 'Collect customer feedback with private routing — issues reach you directly before they become public reviews.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Status Advertising',
    desc: 'Targeted campaigns on WhatsApp Status that put your offers in front of local customers daily.',
  },
];

const products = [
  {
    icon: QrCode,
    title: 'Cubiks QR',
    desc: 'One integrated code linking to reviews, socials, WhatsApp, menu, payments and business info.',
  },
  {
    icon: Smartphone,
    title: 'Digital Visiting Card',
    desc: 'A shareable card that carries your details, links and brand — always in your customer’s pocket.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Digital Business Profile',
    desc: 'Your official page: hours, location, contacts and everything customers look up before visiting.',
  },
];

const steps = [
  {
    icon: ScanLine,
    title: 'Scan',
    desc: 'A customer scans your Cubiks QR code at the counter, table, receipt or storefront.',
  },
  {
    icon: MousePointerClick,
    title: 'Tap',
    desc: 'They tap what they need — leave a review, chat on WhatsApp, follow you, view the menu or pay.',
  },
  {
    icon: PartyPopper,
    title: 'Go',
    desc: 'Done in seconds. You gain the review, the follow, the order — and AI handles the follow-up.',
  },
];

const benefits = [
  {
    title: 'More Google reviews',
    desc: 'Prompt happy customers at the right moment and route quieter feedback privately.',
    icon: Star,
  },
  {
    title: 'Everything in one scan',
    desc: 'One code replaces links, cards, printouts and scattered profiles.',
    icon: QrCode,
  },
  {
    title: 'AI does the chasing',
    desc: 'Automated WhatsApp follow-ups keep working after the customer leaves.',
    icon: Sparkles,
  },
  {
    title: 'Fast, simple experience',
    desc: 'No app download, no sign-up — the customer just scans and taps.',
    icon: Clock,
  },
];

const faqs = [
  {
    q: 'What exactly is a Cubiks QR code?',
    a: 'It is one integrated QR code for your business. A single scan gives customers access to your Google Reviews, social media, WhatsApp, digital menu, payment options and official business information — no app or account needed on their side.',
  },
  {
    q: 'How does the AI review tracking work?',
    a: 'Cubiks monitors your Google review activity with AI and, when appropriate, sends automated WhatsApp follow-ups to encourage happy customers to share their experience publicly.',
  },
  {
    q: 'What is private feedback routing?',
    a: 'When a customer has a concern, their feedback is routed privately to you first. You get the chance to fix the issue directly — before it turns into a public review.',
  },
  {
    q: 'Do my customers need to install anything?',
    a: 'No. Cubiks works entirely through the phone camera and apps your customers already use, like WhatsApp and their browser.',
  },
  {
    q: 'What is included in the Cubiks Starter Pack?',
    a: 'The Starter Pack gets your business live with a Cubiks QR code, your digital business profile and your digital visiting card, plus setup of review tracking and WhatsApp follow-ups.',
  },
  {
    q: 'How do I get started?',
    a: 'Send us a message through the contact form below or chat with us on WhatsApp. We will set up your Cubiks QR code and profile for your business.',
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        aria-expanded={open}
      >
        <span className="font-display text-base font-semibold text-white">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-brand-300 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">{a}</p>
        </div>
      </div>
    </div>
  );
}

function StarterPack() {
  const included = [
    'Cubiks QR code, printed and ready to place',
    'Digital business profile setup',
    'Digital visiting card',
    'AI review tracking with WhatsApp follow-ups',
    'Private feedback routing',
    'WhatsApp Status campaign kick-off',
  ];
  return (
    <div className="relative mx-auto max-w-xl">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-brand-radial blur-2xl" aria-hidden="true" />
      <div className="glass relative rounded-[2rem] p-8 sm:p-10">
        <span className="section-eyebrow">
          <Sparkles size={13} /> Getting started
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
          Cubiks Starter Pack
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Everything your business needs to go live with Cubiks in one package.
        </p>
        <ul className="mt-7 space-y-3.5">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
              <BadgeCheck size={18} className="mt-0.5 shrink-0 text-teal-400" />
              {item}
            </li>
          ))}
        </ul>
        <button onClick={() => navigate('contact')} className="btn-primary mt-8 w-full">
          Get the Starter Pack <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function HeroDepth() {
  const ref = useRef<HTMLDivElement>(null);
  const orbs = useRef<HTMLDivElement[]>([]);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tick = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;
      orbs.current.forEach((orb, i) => {
        const depth = (i + 1) * 6;
        orb.style.transform = `translate3d(${(p.x * depth).toFixed(1)}px, ${(p.y * depth).toFixed(1)}px, 0)`;
      });
      if (Math.abs(p.tx - p.x) < 0.05 && Math.abs(p.ty - p.y) < 0.05) {
        p.raf = 0;
        return;
      }
      p.raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!pos.current.raf) pos.current.raf = requestAnimationFrame(tick);
    };
    const onMove = (e: MouseEvent) => {
      pos.current.tx = e.clientX / window.innerWidth - 0.5;
      pos.current.ty = e.clientY / window.innerHeight - 0.5;
      start();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    const posRef = pos;
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (posRef.current.raf) cancelAnimationFrame(posRef.current.raf);
    };
  }, []);

  const setOrb = (i: number) => (el: HTMLDivElement | null) => {
    if (el) orbs.current[i] = el;
  };

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        ref={setOrb(0)}
        className="hero-orb float-slow left-[8%] top-[22%] h-40 w-40 bg-teal-400/10 blur-3xl"
      />
      <div
        ref={setOrb(1)}
        className="hero-orb float-slower right-[10%] top-[15%] h-56 w-56 bg-brand-400/15 blur-3xl"
      />
      <div
        ref={setOrb(2)}
        className="hero-orb float-slow bottom-[12%] left-[16%] h-32 w-32 bg-brand-300/10 blur-2xl"
      />
      <div
        ref={setOrb(3)}
        className="hero-orb float-slower bottom-[20%] right-[18%] h-44 w-44 bg-teal-300/10 blur-3xl"
      />
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'linear-gradient(rgba(139,61,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(139,61,255,0.07) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <Parallax speed={0.08} className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2">
          <div className="h-full w-full rounded-full bg-brand-radial" aria-hidden="true" />
        </Parallax>
        <HeroDepth />
        <div className="container-cubiks relative">
          <div className="flex justify-center">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal variant="scale">
                <span className="section-eyebrow">
                  <ScanLine size={13} /> Scan • Tap • Go
                </span>
              </Reveal>
              <Reveal variant="flip">
                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
                  One QR code for{' '}
                  <span className="text-gradient">everything</span> your business does
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
                  Cubiks connects your customers to Google Reviews, social media,
                  WhatsApp, digital menus, payments and your official business
                  information — with a single scan.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
                  <button onClick={() => navigate('contact')} className="btn-primary w-full sm:w-auto">
                    Get your Cubiks QR <ArrowRight size={17} />
                  </button>
                  <a
                    href="https://wa.me/917739073327"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp w-full sm:w-auto"
                  >
                    <MessageCircle size={17} /> Chat on WhatsApp
                  </a>
                </div>
              </Reveal>
              <Reveal delay={400}>
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-500">
                  Trusted by local businesses • No app for customers to install
                </p>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative bg-white/85 py-24">
        <div className="container-cubiks">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow !border-brand-600/20 !bg-brand-500/5 !text-brand-700">
                Services
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Beyond the code
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Cubiks works in the background to grow your reputation and keep
                customers engaged.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} variant="up">
                <Tilt max={6} className="h-full">
                  <div className="group h-full rounded-3xl border border-ink-950/10 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-glow">
                    <div className="inline-flex rounded-2xl bg-brand-gradient p-3.5 shadow-glow">
                      <s.icon size={24} className="text-white" />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-ink-950">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <button
                onClick={() => navigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400/40 rounded px-1"
              >
                See all services <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="relative py-24">
        <div className="container-cubiks">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow">Products</span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                Your business, digitized
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Three products, one identity — all powered by your Cubiks QR code.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} variant="scale">
                <Tilt max={7} className="h-full">
                  <div className="glass group h-full rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-400/40 hover:shadow-glow-teal">
                    <div className="inline-flex rounded-2xl border border-teal-400/30 bg-teal-400/10 p-3.5">
                      <p.icon size={24} className="text-teal-400" />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <button
                onClick={() => navigate('products')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 transition-colors hover:text-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-400/40 rounded px-1"
              >
                Explore products <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden bg-white/85 py-24">
        <div className="pointer-events-none absolute inset-0 bg-teal-radial opacity-60" aria-hidden="true" />
        <div className="container-cubiks relative">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow !border-brand-600/20 !bg-brand-500/5 !text-brand-700">
                How it works
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Scan • Tap • Go
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Three steps. No app downloads, no friction, no training needed.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 140} variant="flip">
                <Tilt max={6} className="h-full">
                  <div className="relative h-full rounded-3xl border border-ink-950/10 bg-white p-8 shadow-card">
                    <span className="absolute right-6 top-5 font-display text-5xl font-bold text-brand-500/10">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="inline-flex rounded-2xl bg-brand-gradient p-3.5 shadow-glow">
                      <step.icon size={24} className="text-white" />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-ink-950">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24">
        <div className="container-cubiks">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal variant="left">
              <div>
                <span className="section-eyebrow">Why Cubiks</span>
                <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                  Built to grow your reputation on autopilot
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-400">
                  Every scan is a chance for a review, a follow, a booking or a sale —
                  and Cubiks makes sure none of them slip away.
                </p>
                <div className="mt-9 grid gap-5 sm:grid-cols-2">
                  {benefits.map((b) => (
                    <div key={b.title} className="glass rounded-2xl p-5">
                      <b.icon size={20} className="text-brand-300" />
                      <h3 className="mt-3 font-display text-sm font-semibold">{b.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={150} variant="right">
              <Tilt max={5} scale={1.01}>
                <StarterPack />
              </Tilt>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink-900/85 py-24">
        <div className="container-cubiks">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow">FAQs</span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                Questions, answered
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <FaqItem
                  q={f.q}
                  a={f.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24">
        <div className="container-cubiks">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Reveal variant="left">
              <div>
                <span className="section-eyebrow">Contact</span>
                <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                  Let's get your business connected
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-400">
                  Tell us about your business and we'll set you up with the right Cubiks
                  solution. Prefer to chat? Message us directly on WhatsApp.
                </p>
                <a
                  href="https://wa.me/917739073327"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp mt-8"
                >
                  <MessageCircle size={17} /> Chat on WhatsApp
                </a>
              </div>
            </Reveal>
            <Reveal delay={150} variant="right">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
