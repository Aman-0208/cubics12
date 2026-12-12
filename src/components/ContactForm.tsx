import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const interests = [
  'Cubiks QR',
  'AI Review Tracking + WhatsApp Follow-ups',
  'Feedback Collection',
  'Digital Visiting Card',
  'Digital Business Profile',
  'WhatsApp Status Advertising',
  'Cubiks Starter Pack',
  'General enquiry',
];

export default function ContactForm({ defaultInterest = '' }: { defaultInterest?: string }) {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    interest: defaultInterest || interests[0],
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus('sending');
    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name.trim(),
      business_name: form.businessName.trim() || null,
      phone: form.phone.trim() || null,
      email: form.email.trim(),
      interest: form.interest,
      message: form.message.trim(),
    });
    setStatus(error ? 'error' : 'sent');
  };

  if (status === 'sent') {
    return (
      <div className="glass flex flex-col items-center rounded-3xl px-8 py-14 text-center">
        <CheckCircle2 size={48} className="text-teal-400" />
        <h3 className="mt-5 font-display text-xl font-semibold text-white">
          Message received
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
          Thanks for reaching out. The Cubiks team will get back to you shortly —
          usually within one business day.
        </p>
        <button
          onClick={() => {
            setForm((f) => ({ ...f, name: '', businessName: '', phone: '', email: '', message: '' }));
            setStatus('idle');
          }}
          className="btn-secondary mt-7 text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/30';

  return (
    <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-medium text-slate-300">
            Name *
          </label>
          <input
            id="cf-name"
            required
            value={form.name}
            onChange={update('name')}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="cf-business" className="mb-1.5 block text-xs font-medium text-slate-300">
            Business name
          </label>
          <input
            id="cf-business"
            value={form.businessName}
            onChange={update('businessName')}
            className={inputClass}
            placeholder="Your business"
          />
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
            Phone / WhatsApp
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={form.phone}
            onChange={update('phone')}
            className={inputClass}
            placeholder="+91 00000 00000"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-medium text-slate-300">
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            className={inputClass}
            placeholder="you@business.com"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-interest" className="mb-1.5 block text-xs font-medium text-slate-300">
          I'm interested in
        </label>
        <select
          id="cf-interest"
          value={form.interest}
          onChange={update('interest')}
          className={`${inputClass} appearance-none`}
        >
          {interests.map((i) => (
            <option key={i} value={i} className="bg-ink-850 text-white">
              {i}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-medium text-slate-300">
          Message *
        </label>
        <textarea
          id="cf-message"
          required
          rows={4}
          value={form.message}
          onChange={update('message')}
          className={inputClass}
          placeholder="Tell us about your business and what you need"
        />
      </div>

      {status === 'error' && (
        <p className="mt-4 flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle size={16} />
          Something went wrong sending your message. Please try again.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full disabled:opacity-60">
        {status === 'sending' ? (
          <>
            <Loader2 size={17} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}
