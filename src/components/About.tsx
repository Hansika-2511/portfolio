'use client';

import { site } from '@/site';

const { about } = site;


const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

/** Exact order requested — nine items only */
const STACK_TECH = [
  { label: 'Angular', src: `${CDN}/angular/angular-original.svg` },
  { label: 'ReactJS', src: `${CDN}/react/react-original.svg` },
  { label: 'NodeJS', src: `${CDN}/nodejs/nodejs-original.svg` },
  { label: 'AI', src: `${CDN}/tensorflow/tensorflow-original.svg` },
  { label: 'NextJS', src: `${CDN}/nextjs/nextjs-original.svg` },
  { label: 'Docker', src: `${CDN}/docker/docker-original.svg` },
  {
    label: 'AWS',
    src: `${CDN}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
    wide: true,
  },
  { label: 'HTML', src: `${CDN}/html5/html5-original.svg` },
  { label: 'CSS', src: `${CDN}/css3/css3-original.svg` },
] as const;

const STACK_BULLETS = [
  'Develop highly interactive front ends with Angular, React, Next.js, HTML, and CSS.',
  'Build full-stack experiences with Node.js, APIs, and scalable architecture.',
  'Deploy and operate with Docker, AWS, and AI tooling where it accelerates delivery.',
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t pt-20 pb-12 sm:pt-24 sm:pb-14 md:pt-28 md:pb-16"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(4rem,18vw,14rem)] font-extrabold uppercase leading-none opacity-[0.03]"
        style={{ color: 'var(--text)' }}
        aria-hidden
      >
        About
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-[clamp(1rem,5vw,2rem)] sm:px-[clamp(1.25rem,6vw,2.5rem)] lg:px-8">
        <header className="mb-14 md:mb-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 font-mono text-sm tracking-wide" style={{ color: 'var(--text-dim)' }}>
                01. about_me
              </p>
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight" style={{ color: 'var(--text)' }}>
                About{' '}
                <span className="gradient-text">me</span>
                <span style={{ color: 'var(--text-dim)' }}>.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                A bit about who I am, how I work, and what I bring to a team.
              </p>
            </div>
            <div
              className="hidden h-px w-full max-w-xs bg-gradient-to-r from-transparent via-white/25 to-transparent md:block md:max-w-md"
              aria-hidden
            />
          </div>
        </header>

        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Stack — was portrait + pills; same devicon grid as former Skills section */}
          <div className="order-2 mx-auto w-full max-w-lg lg:order-1 lg:mx-0 lg:max-w-none">
            <div className="mb-6 md:mb-8">
              <div
                className="mb-4 h-px w-full max-w-md bg-gradient-to-r from-transparent via-white/25 to-transparent"
                aria-hidden
              />
              <p className="mb-3 font-mono text-sm tracking-wide" style={{ color: 'var(--text-dim)' }}>
                stack
              </p>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text)' }}>
                What I work with
              </h3>
            </div>
            

            <div className="mb-10 grid grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6">
              {STACK_TECH.map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt=""
                    width={40}
                    height={40}
                    className={
                      'wide' in item && item.wide
                        ? 'h-9 w-auto max-w-[5.25rem] object-contain opacity-65 grayscale transition-all duration-200 hover:scale-110 hover:opacity-100 hover:grayscale-0 sm:h-10 sm:max-w-[6rem]'
                        : 'h-9 w-9 object-contain opacity-65 grayscale transition-all duration-200 hover:scale-110 hover:opacity-100 hover:grayscale-0 sm:h-10 sm:w-10'
                    }
                  />
                  <span className="text-[10px] font-medium leading-tight sm:text-xs" style={{ color: 'var(--text-dim)' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <ul className="space-y-4">
              {STACK_BULLETS.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
                  <span className="mt-0.5 shrink-0 text-amber-500" aria-hidden>
                    ⚡
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Copy */}
          <div className="order-1 space-y-10 lg:order-2">
            <div className="space-y-5 text-[length:clamp(0.9375rem,1.6vw,1.0625rem)] leading-[1.75]" style={{ color: 'var(--text-muted)' }}>
              <p className="text-pretty">
                <span className="font-semibold text-white">{site.name}</span> — {about.intro}
              </p>
              <p className="text-pretty">{about.body}</p>
              <p className="text-pretty border-l-2 border-white/20 pl-5 italic" style={{ color: 'var(--text-dim)' }}>
                {about.closing}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {about.techChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border px-3 py-1.5 text-xs font-medium text-white/90 sm:text-sm"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {about.highlights.map((h) => (
                <div
                  key={h.title}
                  className="card-hover rounded-2xl border p-5 transition-colors hover:border-white/20"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                >
                  <h3 className="mb-2 text-sm font-semibold text-white">{h.title}</h3>
                  <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--text-dim)' }}>
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
