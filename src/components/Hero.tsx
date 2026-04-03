'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { site } from '@/site';

const phrases = [...site.heroTypingPhrases];

const socialLinks = [
  {
    label: 'GitHub',
    href: site.social.github,
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          fillRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: site.social.linkedin,
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

function ProfileAvatar({ className }: { className?: string }) {
  return (
    <div className={`relative isolate flex items-center justify-center ${className ?? ''}`}>
      {/* Outer soft bloom — brighter than before, still glass-forward */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(88vw,320px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:w-[min(62vw,380px)] md:blur-[40px]"
        style={{
          background:
            'radial-gradient(circle closest-side, rgba(255, 255, 255, 0.14) 0%, rgba(248, 236, 220, 0.1) 42%, rgba(220, 200, 180, 0.06) 58%, transparent 76%)',
        }}
        aria-hidden
      />
      {/* Inner rim glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(70vw,280px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl sm:w-[min(48vw,320px)]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 250, 245, 0.18) 0%, rgba(225, 205, 185, 0.1) 48%, transparent 68%)',
        }}
        aria-hidden
      />
      <div
        className="relative aspect-square w-[min(52vw,220px)] overflow-hidden rounded-full sm:w-[min(42vw,260px)] md:w-[min(36vw,280px)] lg:w-[280px] xl:w-[300px]"
        style={{
          border: '1px solid rgba(255, 255, 255, 0.28)',
          boxShadow: `
            inset 0 1px 0 rgba(255, 255, 255, 0.5),
            inset 0 0 0 1px rgba(255, 255, 255, 0.1),
            0 0 26px 3px rgba(255, 255, 255, 0.16),
            0 0 56px 12px rgba(210, 192, 172, 0.22),
            0 0 88px 22px rgba(190, 168, 145, 0.14)
          `,
        }}
      >
        <Image
          src={site.profileImage}
          alt={site.name}
          fill
          priority
          sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 300px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = phrases[phraseIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 75);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setTyping(false), 2200);
      return () => clearTimeout(t);
    }
    if (displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38);
      return () => clearTimeout(t);
    }
    setPhraseIndex((i) => (i + 1) % phrases.length);
    setTyping(true);
  }, [displayed, typing, phraseIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-x-hidden bg-black pt-[5.5rem] pb-16 text-white sm:pt-28 sm:pb-20 md:pb-24"
    >
      <div className="landing-watermark-portfolio-glow" aria-hidden>
        PORTFOLIO
      </div>
      <div className="landing-watermark-portfolio" aria-hidden>
        PORTFOLIO
      </div>

      {/* Fluid horizontal inset: ~5–12% on large screens, comfortable on phones */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1920px] min-h-[calc(100dvh-5.5rem)] items-center px-[clamp(1rem,5vw,8rem)] sm:px-[clamp(1.25rem,6vw,9rem)] lg:px-[clamp(2rem,8vw,10rem)] xl:px-[clamp(2.5rem,10vw,12rem)]">
        <div className="grid w-full grid-cols-1 items-center gap-10 py-4 sm:gap-12 md:grid-cols-2 md:gap-x-[clamp(1.5rem,4vw,4rem)] md:gap-y-0 md:py-6 lg:gap-x-[clamp(2rem,5vw,5.5rem)] xl:gap-x-[clamp(2.5rem,6vw,7rem)] 2xl:gap-x-24">
          {/* Photo: first on mobile, right column on md+ */}
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <ProfileAvatar />
          </div>

          {/* Copy: second on mobile, left column on md+ */}
          <div className="order-2 animate-fade-in-up text-center md:order-1 md:text-left">
            <p className="mb-4 flex flex-wrap items-center justify-center gap-2 text-[clamp(1.5rem,5vw,2.75rem)] font-bold leading-tight tracking-tight text-white sm:mb-5 sm:gap-3 md:justify-start">
              <span>Hi there</span>
              <span
                className="animate-wave-hand text-[1.08em] leading-none"
                role="img"
                aria-label="Waving hand"
              >
                👋
              </span>
            </p>

            <h1 className="mb-6 text-[clamp(1.75rem,6vw,4.5rem)] font-extrabold leading-[1.12] tracking-tight text-white sm:mb-8 md:mb-10">
              <span>I&apos;m </span>
              <span className="break-words">{displayed}</span>
              <span className="animate-pulse font-light" aria-hidden>
                {' '}
                |
              </span>
            </h1>

            <p className="mb-8 w-full max-w-full text-pretty text-center text-[clamp(0.9375rem,calc(0.5rem+2vw),1.25rem)] font-normal leading-[1.65] text-white/85 sm:mb-10 md:text-left md:leading-relaxed lg:text-[clamp(1rem,calc(0.55rem+1.2vw),1.375rem)]">
              {site.heroBio}
            </p>

            <div className="flex justify-center gap-6 sm:gap-8 md:justify-start">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-white opacity-90 transition-opacity hover:opacity-100"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
