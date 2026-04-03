'use client';

import { useState } from 'react';
import { site } from '@/site';

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconMap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-10a7 7 0 10-14 0c0 5.65 7 10 7 10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconGitHub({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.375.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const contactMethods = [
  {
    label: 'Email',
    value: 'gahansika1@gmail.com',
    href: 'mailto:gahansika1@gmail.com',
    Icon: IconMail,
  },
  {
    label: 'Phone',
    value: '+91 9035858634',
    href: 'tel:+919035858634',
    Icon: IconPhone,
  },
  {
    label: 'Location',
    value: 'Bengaluru, Karnataka, India',
    href: 'https://www.google.com/maps/place/1,+Samrat+Ashoka+Rd,+NGR+Layout,+Roopena+Agrahara,+Bommanahalli,+Bengaluru,+Karnataka+560068/@12.9099923,77.6230434,18z/data=!3m1!4b1!4m15!1m8!3m7!1s0x3bae1458e6baac69:0x1d02c77cc85211ed!2sMadiwala,+1st+Stage,+BTM+Layout,+Bengaluru,+Karnataka+560068!3b1!8m2!3d12.9226373!4d77.6174442!16zL20vMDVrMThq!3m5!1s0x3bae14ee67d18a9d:0x55a97800b28e6ff7!8m2!3d12.9099909!4d77.6237319!16s%2Fg%2F11c2vngt7c?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D',
    Icon: IconMap,
  },
] as const;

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

  const iconWrap =
    'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.07] to-transparent text-white/75 transition-colors group-hover:border-white/20 group-hover:text-white';

  return (
    <section
      id="contact"
      className="px-4 pb-24 pt-8 sm:px-6 sm:pt-10 md:pt-12"
      style={{ backgroundColor: 'var(--bg-alt)' }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            04. contact
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl" style={{ color: 'var(--text)' }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md" style={{ color: 'var(--text-dim)' }}>
            Have a project in mind or want to chat? My inbox is always open.
          </p>
        </div>

        <div className="grid gap-12 pl-14 sm:pl-24 md:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>
              Let&apos;s talk
            </h3>
            <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Whether you have a project to discuss, a job opportunity, or just want to say hi — I&apos;m happy to
              connect!
            </p>

            <div className="space-y-3">
              {contactMethods.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.02]"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  <span className={iconWrap} aria-hidden>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
                      {label}
                    </div>
                    <div className="break-words text-sm text-white transition-colors group-hover:text-white/95">
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              {[
                { label: 'GitHub', href: site.social.github, Icon: IconGitHub },
                { label: 'LinkedIn', href: site.social.linkedin, Icon: IconLinkedIn },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.07] to-transparent text-white/60 transition-all duration-200 hover:border-white/20 hover:text-white"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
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
                placeholder="Enter you name"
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
                placeholder="Enter your email"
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
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
