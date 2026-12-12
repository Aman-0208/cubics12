import {
  ScanLine,
  ArrowRight,
  Target,
  Eye,
  HeartHandshake,
  TrendingUp,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Reveal, Parallax } from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import Logo from '@/components/Logo';
import { navigate } from '@/lib/router';

const values = [
  {
    icon: Target,
    title: 'Simple by design',
    desc: 'If a customer needs instructions, it is too complicated. Cubiks works in one scan and one tap.',
  },
  {
    icon: HeartHandshake,
    title: 'Businesses first',
    desc: 'Every feature exists to solve a real problem owners face: getting reviews, staying reachable, being found.',
  },
  {
    icon: Eye,
    title: 'Honest growth',
    desc: 'We help you earn real reviews and real engagement — never fake numbers.',
  },
];

const focus = [
  {
    icon: TrendingUp,
    title: 'Reputation',
    desc: 'AI-powered review activity tracking with automated WhatsApp follow-ups that turn happy customers into public reviews.',
  },
  {
    icon: MessageCircle,
    title: 'Reachability',
    desc: 'One scan connects customers to your WhatsApp, socials, menu and payments — wherever they meet you.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    desc: 'Private feedback routing keeps concerns in your hands, and official business info keeps customers informed.',
  },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
        <Parallax speed={0.08} className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2">
          <div className="h-full w-full rounded-full bg-brand-radial" aria-hidden="true" />
        </Parallax>
        <div className="container-cubiks relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="section-eyebrow">
                <ScanLine size={13} /> About Us
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
                Connecting businesses and customers,{' '}
                <span className="text-gradient">one scan at a time</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
                Cubiks is a digital business connectivity platform. We believe every
                business — from a corner café to a growing clinic — deserves the same
                effortless way to be reviewed, contacted, followed and paid. Our answer
                is one integrated QR code: Scan • Tap • Go.
              </p>
            </Reveal>
          </div>

          <Reveal delay={250} variant="scale">
            <div className="mx-auto mt-16 flex max-w-md justify-center">
              <div className="glass flex flex-col items-center rounded-3xl px-12 py-10">
                <Logo size={56} withText={false} />
                <p className="mt-5 font-display text-lg font-semibold text-white">
                  The infinity idea
                </p>
                <p className="mt-2 text-center text-sm leading-relaxed text-slate-400">
                  Our mark is an infinity loop — the ongoing loop between a business and
                  its customers. Every scan starts it again.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we focus on */}
      <section className="bg-white/85 py-24">
        <div className="container-cubiks">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow !border-brand-600/20 !bg-brand-500/5 !text-brand-700">
                What we do
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Three things, done properly
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 120} variant="up">
                <div className="h-full rounded-3xl border border-ink-950/10 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-glow">
                  <div className="inline-flex rounded-2xl bg-brand-gradient p-3.5 shadow-glow">
                    <f.icon size={24} className="text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-ink-950">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container-cubiks">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-eyebrow">Values</span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                How we build
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 120} variant="scale">
                <div className="glass h-full rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-400/40 hover:shadow-glow-teal">
                  <v.icon size={26} className="text-teal-400" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-14 text-center">
              <button onClick={() => navigate('services')} className="btn-primary">
                Explore what Cubiks offers <ArrowRight size={17} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
