import { MessageCircle } from 'lucide-react';
import { navigate } from '@/lib/router';
import { Reveal } from './Reveal';

export default function CtaBand() {
  return (
    <section className="cta-band relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-brand-gradient opacity-95" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(63,232,212,0.4), transparent 45%)',
        }}
        aria-hidden="true"
      />
      <div className="container-cubiks relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to put your business behind one scan?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Get a Cubiks QR code set up for your business — reviews, chat, socials,
              menu, payments and info, all in one place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get your Cubiks QR
              </button>
              <a
                href="https://wa.me/917739073327"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
