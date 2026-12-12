import { Clock, Instagram, Mail, MessageCircle, Phone, ScanLine } from 'lucide-react';
import { Reveal, Parallax } from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
        <Parallax speed={0.08} className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2">
          <div className="h-full w-full rounded-full bg-brand-radial" aria-hidden="true" />
        </Parallax>
        <div className="container-cubiks relative">
          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal variant="scale">
                <span className="section-eyebrow">
                  <ScanLine size={13} /> Contact
                </span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
                  Let's put your business <span className="text-gradient">on one scan</span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-slate-400">
                  Tell us about your business and what you need. We'll recommend the right
                  Cubiks setup — whether that is the Starter Pack, review tracking or
                  WhatsApp Status campaigns.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-10 space-y-4">
                  <a
                    href="https://wa.me/917739073327"
                    target="_blank"
                    rel="noreferrer"
                    className="glass flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-400/40"
                  >
                    <span className="rounded-xl bg-teal-400/15 p-3">
                      <MessageCircle size={20} className="text-teal-400" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        WhatsApp us
                      </span>
                      <span className="block text-xs text-slate-400">
                        +91 77390 73327 · Fastest way to reach us
                      </span>
                    </span>
                  </a>
                  <div className="glass flex items-center gap-4 rounded-2xl p-5">
                    <span className="rounded-xl bg-brand-500/15 p-3">
                      <Mail size={20} className="text-brand-300" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        Info@cubiks.co.in
                      </span>
                      <span className="block text-xs text-slate-400">
                        We reply within one business day
                      </span>
                    </span>
                  </div>
                  <a href="tel:+917739073327" className="glass flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40">
                    <span className="rounded-xl bg-brand-500/15 p-3">
                      <Phone size={20} className="text-brand-300" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">+91 77390 73327</span>
                      <span className="block text-xs text-slate-400">Call the Cubiks team directly</span>
                    </span>
                  </a>
                  <a href="https://instagram.com/cubiksindia" target="_blank" rel="noreferrer" className="glass flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-400/40">
                    <span className="rounded-xl bg-pink-500/15 p-3">
                      <Instagram size={20} className="text-pink-400" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">@cubiksindia</span>
                      <span className="block text-xs text-slate-400">Follow Cubiks on Instagram</span>
                    </span>
                  </a>
                  <div className="glass flex items-center gap-4 rounded-2xl p-5">
                    <span className="rounded-xl bg-brand-500/15 p-3">
                      <Clock size={20} className="text-brand-300" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">Monday – Saturday</span>
                      <span className="block text-xs text-slate-400">9:00 – 18:00 support hours</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} variant="right">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
