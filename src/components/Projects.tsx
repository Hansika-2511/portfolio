'use client';

import { useState } from 'react';

const projects = [
  {
    title: 'TechBytes',
    description: 'A modern tech news aggregation platform with real-time updates, category filtering, and bookmarking. Uses serverless functions to fetch from multiple news APIs.',
    image: '📰',
    tech: ['React', 'Vite', 'Vercel', 'REST APIs'],
    features: ['Real-time news aggregation', 'Category filtering', 'Bookmarking', 'Serverless functions'],
    live: '#',
    github: '#',
    featured: true,
  },
  {
    title: 'Finance+',
    description: 'Personal finance manager to track income, expenses, and savings goals with beautiful charts and analytics dashboard.',
    image: '💰',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Expense tracking', 'Budget goals', 'Analytics charts', 'CSV export'],
    live: '#',
    github: '#',
    featured: true,
  },
  {
    title: 'Chat+',
    description: 'Real-time messaging application with rooms, direct messages, file sharing, and typing indicators built with Socket.io.',
    image: '💬',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    features: ['Real-time messaging', 'Chat rooms', 'File sharing', 'Typing indicators'],
    live: '#',
    github: '#',
    featured: true,
  },
  {
    title: 'LEAP Insurance Portal',
    description: 'Large-scale MERN stack insurance portal serving 10k+ daily users with AWS infrastructure, policy management, and claims processing.',
    image: '🛡️',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
    features: ['Policy management', 'Claims processing', 'AWS S3 storage', 'Role-based access'],
    live: '#',
    github: '#',
    featured: false,
  },
  {
    title: 'EApp Insurance',
    description: 'Mobile-first insurance application built with IBM MobileFirst Platform for Android and iOS, featuring offline capabilities.',
    image: '📱',
    tech: ['IBM MFP', 'Java', 'MS SQL', 'HTML/CSS'],
    features: ['Cross-platform mobile', 'Offline support', 'Secure data sync', 'Policy calculator'],
    live: '#',
    github: '#',
    featured: false,
  },
  {
    title: 'This Portfolio',
    description: 'Personal developer portfolio built with Next.js, TypeScript, and Tailwind CSS featuring dark theme and smooth animations.',
    image: '🚀',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    features: ['Dark theme', 'Smooth animations', 'Fully responsive', 'TypeScript'],
    live: '#',
    github: '#',
    featured: false,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const filtered = filter === 'featured' ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            04. projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4" style={{ color: 'var(--text-dim)' }}>
            Things I&apos;ve built that I&apos;m proud of
          </p>

          <div className="flex justify-center gap-3 mt-6">
            {(['all', 'featured'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-white text-black'
                    : 'border text-white/55 hover:border-white/25 hover:text-white'
                }`}
                style={
                  filter === f
                    ? undefined
                    : { borderColor: 'var(--border)' }
                }
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="card-hover group flex flex-col rounded-xl border p-6"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{project.image}</span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.github}
                    className="transition-colors hover:text-white"
                    style={{ color: 'var(--text-dim)' }}
                    title="GitHub"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                  <a
                    href={project.live}
                    className="transition-colors hover:text-white"
                    style={{ color: 'var(--text-dim)' }}
                    title="Live"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--text)' }}>
                {project.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {project.description}
              </p>

              {/* Features */}
              <ul className="space-y-1 mb-4">
                {project.features.slice(0, 3).map((f) => (
                  <li className="flex gap-2 text-xs" style={{ color: 'var(--text-dim)' }} key={f}>
                    <span className="text-white/45">▹</span> {f}
                  </li>
                ))}
              </ul>

              {/* Tech */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border px-2 py-0.5 font-mono text-xs"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
