'use client';

const experiences = [
  {
    role: 'Full Stack Developer',
    company: 'Streebo Solutions Ltd.',
    period: 'Jan 2024 – Present',
    type: 'Full-time',
    description: 'Leading development of enterprise-scale web applications, mentoring junior developers, and driving architectural decisions.',
    highlights: ['Architected microservices backend using Node.js & Express', 'Reduced API response times by 40% via query optimization', 'Led a team of 4 for the LEAP Insurance Portal'],
    tech: ['React', 'Node.js', 'AWS', 'MongoDB'],
  },
  {
    role: 'Associate Full Stack Developer',
    company: 'Streebo Solutions Ltd.',
    period: 'Jul 2021 – Dec 2023',
    type: 'Full-time',
    description: 'Built and maintained full-stack features across multiple client projects, focusing on performance and code quality.',
    highlights: ['Developed real-time chat features using Socket.io', 'Integrated AWS services for scalable file storage', 'Built insurance portal serving 10k+ daily users'],
    tech: ['React', 'Node.js', 'Socket.io', 'MySQL'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Streebo Solutions Ltd.',
    period: 'Jan 2021 – Jun 2021',
    type: 'Internship',
    description: 'Worked on frontend tasks, bug fixes, and gained hands-on experience with production codebases.',
    highlights: ['Contributed to EApp mobile application UI', 'Fixed 30+ bugs across the insurance portal', 'Learned IBM MobileFirst Platform development'],
    tech: ['Java', 'IBM MFP', 'HTML', 'CSS'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-4 pb-24 pt-10 sm:px-6 sm:pt-12 md:pt-14">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            02. experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-white/50 via-white/20 to-transparent sm:left-8" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-14 sm:pl-24">
                <div className="absolute left-2 top-1.5 h-5 w-5 rounded-full border-2 border-black bg-white shadow-[0_0_12px_rgba(255,255,255,0.35)] sm:left-6" />

                <div className="rounded-xl p-6 card-hover border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>{exp.role}</h3>
                      <p className="font-medium" style={{ color: 'var(--text-muted)' }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-mono block" style={{ color: 'var(--text-dim)' }}>{exp.period}</span>
                      <span className="mt-1 inline-block rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-white/80">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{exp.description}</p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                        <span className="mt-0.5 text-white/50">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded border font-mono" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
