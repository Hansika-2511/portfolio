'use client';

const education = [
  {
    institution: 'Sir M. Visvesvaraya Institute of Technology',
    location: 'Bengaluru, KA',
    degree: 'Bachelor of Engineering',
    period: 'Aug. 2021 – May 2025',
  },
  {
    institution: 'Sree Vijaya PU College',
    location: 'Bengaluru, KA',
    degree: 'Pre-University',
    period: 'Jun. 2019 – May 2021',
  },
  {
    institution: 'Kishora Vidya Bhavana',
    location: 'Bengaluru, KA',
    degree: 'SSLC',
    period: 'Jun. 2017 – May 2019',
  },
] as const;

export default function Education() {
  return (
    <section
      id="education"
      className="px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8 md:pb-14 md:pt-10"
      style={{ backgroundColor: 'var(--bg-alt)' }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            03. education
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Same inset as experience cards (timeline gutter) so edges line up */}
        <div className="space-y-8 pl-14 sm:pl-24">
          {education.map((edu) => (
            <div
              key={`${edu.institution}-${edu.period}`}
              className="card-hover rounded-xl border p-6"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
            >
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold sm:text-lg" style={{ color: 'var(--text)' }}>
                  {edu.institution}
                </h3>
                <span className="shrink-0 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {edu.location}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm italic sm:text-base" style={{ color: 'var(--text-muted)' }}>
                  {edu.degree}
                </p>
                <span className="shrink-0 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
