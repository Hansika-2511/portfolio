'use client';

import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  const inputClass =
    'w-full rounded-lg border px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:outline-none focus:ring-1 focus:ring-white/30';

  return (
    <section id="contact" className="py-24 px-4 sm:px-6" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            06. contact
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl" style={{ color: 'var(--text)' }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md" style={{ color: 'var(--text-dim)' }}>
            Have a project in mind or want to chat? My inbox is always open.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>
              Let&apos;s talk
            </h3>
            <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Whether you have a project to discuss, a job opportunity, or just want to say hi — I&apos;m happy to
              connect!
            </p>

            <div className="space-y-4">
              {[
                { icon: '📧', label: 'Email', value: 'yourmail@gmail.com', href: 'mailto:yourmail@gmail.com' },
                { icon: '📱', label: 'Phone', value: '+91 00000 00000', href: 'tel:+910000000000' },
                { icon: '📍', label: 'Location', value: 'Your City, Gujarat, India', href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-lg border p-4 transition-colors hover:border-white/25"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs" style={{ color: 'var(--text-dim)' }}>
                      {item.label}
                    </div>
                    <div className="text-sm text-white transition-colors group-hover:text-white/90">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              {[
                { label: 'GitHub', icon: 'GH', href: '#' },
                { label: 'LinkedIn', icon: 'LI', href: '#' },
                { label: 'Twitter', icon: 'TW', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border text-xs text-white/50 transition-all hover:scale-110 hover:border-white/25 hover:text-white"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm" style={{ color: 'var(--text-muted)' }}>
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className={inputClass}
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm" style={{ color: 'var(--text-muted)' }}>
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@example.com"
                className={inputClass}
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm" style={{ color: 'var(--text-muted)' }}>
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or just say hello..."
                className={`${inputClass} resize-none`}
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
              />
            </div>
            <button
              type="submit"
              disabled={status !== 'idle'}
              className="w-full rounded-lg bg-white py-3 font-medium text-black transition-all hover:bg-white/90 disabled:scale-100 disabled:bg-white/50"
            >
              {status === 'sending' ? '⏳ Sending...' : status === 'sent' ? '✅ Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
