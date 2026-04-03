'use client';

type Highlight = { title: string; text: string };

type ExperienceEntry = {
  company: string;
  location: string;
  role: string;
  period?: string;
  type?: string;
  highlights: Highlight[];
  tech?: string[];
};

const experiences: ExperienceEntry[] = [
  {
    company: 'Kenpath Technology Pvt Ltd',
    location: 'Bengaluru, KA',
    role: 'Product Intern',
    period: 'Jul. 2025 – Present',
    type: 'Internship',
    highlights: [
      {
        title: 'Web Development:',
        text: 'Engineered flexible and reusable web applications utilizing React.js, Angular, Node.js, and Express.js, implementing responsive design principles and component-based architecture.',
      },
      {
        title: 'DevOps:',
        text: 'Streamlined application deployment workflows by containerizing static web applications with Docker, reducing deployment time and ensuring consistent environments across development and production.',
      },
      {
        title: 'Collaboration:',
        text: 'Contributed to cross-functional development teams on multiple concurrent projects, gaining hands-on experience with full-stack JavaScript development and modern DevOps practices.',
      },
    ],
    tech: ['React', 'Angular', 'Node.js', 'Express', 'Docker'],
  },
  {
    company: 'Take it Smart PVT LTD',
    location: 'Bengaluru, KA',
    role: 'Data Analytics Intern',
    period: 'Jun. 2024 – Aug. 2024',
    type: 'Internship',
    highlights: [
      {
        title: 'Power BI Dashboards:',
        text: 'Developed comprehensive Power BI dashboards for operational analytics at Blinkit, enabling data-driven decision making through interactive visualizations and real-time performance monitoring.',
      },
      {
        title: 'Business Analytics:',
        text: 'Created advanced analytical dashboards for Zomato performance analysis and coffee sales trend monitoring, providing actionable insights to optimize business operations and identify market opportunities.',
      },
    ],
    tech: ['Power BI', 'Analytics'],
  },
  {
    company: 'ComedKares Innovations',
    location: 'Bengaluru, KA',
    role: 'Robotics Engineering Intern',
    type: 'Internship',
    highlights: [
      {
        title: 'Autonomous Robotics:',
        text: 'Built autonomous line-following and obstacle-avoidance robots using IR sensors, ultrasonic sensors, and Arduino microcontrollers, implementing real-time sensor fusion and control algorithms.',
      },
      {
        title: 'Computer Vision:',
        text: 'Developed a lane-following robot incorporating computer vision techniques with Raspberry Pi, achieving precise path tracking and navigation through advanced image processing and machine learning algorithms.',
      },
    ],
    tech: ['Arduino', 'Raspberry Pi', 'Computer Vision'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 md:pb-12 md:pt-14">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            02. experience
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-white/50 via-white/20 to-transparent sm:left-8" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={`${exp.company}-${i}`} className="relative pl-14 sm:pl-24">
                <div className="absolute left-2 top-1.5 h-5 w-5 rounded-full border-2 border-black bg-white shadow-[0_0_12px_rgba(255,255,255,0.35)] sm:left-6" />

                <div className="card-hover rounded-xl border p-6" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>
                      {exp.company}
                    </h3>
                    <span className="shrink-0 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {exp.location}
                    </span>
                  </div>

                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <p className="flex items-start gap-2 text-sm italic sm:text-base" style={{ color: 'var(--text-muted)' }}>
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" aria-hidden />
                      {exp.role}
                    </p>
                    <div className="flex shrink-0 flex-col items-end gap-1 text-right">
                      {exp.period ? (
                        <span className="font-mono text-sm italic" style={{ color: 'var(--text-dim)' }}>
                          {exp.period}
                        </span>
                      ) : null}
                      {exp.type ? (
                        <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-white/80">
                          {exp.type}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <ul className="mb-4 space-y-3">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed sm:text-[0.9375rem]" style={{ color: 'var(--text-muted)' }}>
                        <span className="mt-1.5 shrink-0 text-white/40" aria-hidden>
                          ○
                        </span>
                        <span>
                          <span className="font-semibold text-white/95">{h.title}</span>{' '}
                          {h.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {exp.tech && exp.tech.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded border px-2 py-1 font-mono text-xs"
                          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
