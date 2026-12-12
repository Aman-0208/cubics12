import {
  ScanLine,
  ArrowRight,
  TrendingUp,
  MessageCircle,
  ShieldCheck,
  Instagram,
  Check,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { navigate } from '@/lib/router';

const services = [
  {
    icon: TrendingUp,
    name: 'AI Review Activity Tracking',
    tagline: 'Grow your Google reviews on autopilot',
    desc: 'Cubiks uses AI to monitor your Google review activity and identifies the right moments to follow up. Happy customers get an automated, friendly WhatsApp nudge to share their experience publicly — no awkward asking at the counter.',
    points: [
      'AI monitoring of Google review activity',
      'Automated WhatsApp follow-ups',
      'Prompts timed to the customer visit',
      'More public reviews from real customers',
    ],
  },
  {
    icon: ShieldCheck,
    name: 'Customer Feedback Collection',
    tagline: 'Hear problems before the world does',
    desc: 'Collect structured feedback from every customer, with private feedback routing: when something went wrong, it comes straight to you first. You fix it privately, and fewer frustrations end up as public one-star reviews.',
    points: [
      'Simple feedback collection after each visit',
      'Private routing of concerns to the business',
      'Happy customers guided toward Google Reviews',
      'A clear picture of how your business is doing',
    ],
  },
  {
    icon: MessageCircle,
    name: 'WhatsApp Status Advertising',
    tagline: 'Your offers, in front of local customers daily',
    desc: 'Run targeted advertising campaigns on WhatsApp Status — the place many customers check every day. Cubiks plans and runs the campaigns so your promotions, new items and announcements actually get seen.',
    points: [
      'Targeted WhatsApp Status campaigns',
      'Daily visibility among local customers',
      'Campaign planning handled for you',
      'Perfect for offers, launches and updates',
    ],
  },
  {
    icon: Instagram,
    name: 'Connected Presence Setup',
    tagline: 'Every channel, one scan away',
    desc: 'As part of your Cubiks setup, we connect your Google Reviews, social media, WhatsApp, digital menu, payment options and official business information behind your QR code — and keep it consistent.',
    points: [
      'Google, socials, WhatsApp, menu and payments linked',
      'One integrated QR code for all of it',
      'Official business information kept accurate',
      'Updates without reprinting anything',
    ],
  },
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-brand-radial" aria-hidden="true" />
        <div className="container-cubiks relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="section-eyebrow">
                <ScanLine size={13} /> Services
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
                Services that work <span className="text-gradient">after the scan</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
                Cubiks is more than a QR code. Around it, we run the services that grow
                your reviews, protect your reputation and keep customers engaged.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-cubiks space-y-8">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={i * 60} variant={i % 2 === 0 ? 'left' : 'right'}>
              <div
                className={`glass grid items-center gap-8 rounded-[2rem] p-8 sm:p-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <div className="inline-flex rounded-2xl bg-brand-gradient p-3.5 shadow-glow">
                    <s.icon size={26} className="text-white" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-white">
                    {s.name}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-teal-400">{s.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                  <button
                    onClick={() => navigate('contact')}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/10 px-6 py-3 text-sm font-semibold text-brand-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500/20"
                  >
                    Enquire about {s.name.split(' ')[0]} <ArrowRight size={15} />
                  </button>
                </div>
                <ul className="space-y-3.5 rounded-2xl border border-white/10 bg-ink-900/60 p-7">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 rounded-full bg-teal-400/15 p-1">
                        <Check size={12} className="text-teal-400" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
