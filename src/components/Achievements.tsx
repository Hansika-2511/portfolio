'use client';

const achievements = [
  {
    title: 'Star Performer Award',
    org: 'Aditya Birla Sun Life Insurance',
    year: '2025',
    icon: '⭐',
    description: 'Recognized for exceptional performance and outstanding contributions to project delivery.',
  },
  {
    title: 'Commitment Value Champion',
    org: 'Aditya Birla Sun Life Insurance',
    year: '2024',
    icon: '🏆',
    description: 'Awarded for demonstrating unwavering commitment and dedication to project goals.',
  },
  {
    title: 'Focus & Result Orientation Champion',
    org: 'Aditya Birla Sun Life Insurance',
    year: '2023',
    icon: '🎯',
    description: 'Recognized for strong focus on delivering measurable results and business value.',
  },
  {
    title: 'Innovation Award',
    org: 'Streebo Solutions Ltd.',
    year: '2023',
    icon: '💡',
    description: 'Awarded for proposing and implementing an innovative solution that improved performance by 40%.',
  },
  {
    title: 'Best Team Player',
    org: 'Streebo Solutions Ltd.',
    year: '2022',
    icon: '🤝',
    description: 'Recognized by peers and management for collaborative spirit and knowledge sharing.',
  },
  {
    title: 'Rising Star',
    org: 'Streebo Solutions Ltd.',
    year: '2021',
    icon: '🌟',
    description: 'Acknowledged as the most promising new developer of the year during internship.',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            05. achievements
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Awards & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="mt-4" style={{ color: 'var(--text-dim)' }}>
            Milestones that mark my professional journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((ach, i) => (
            <div
              key={i}
              className="card-hover group relative overflow-hidden rounded-xl border p-5"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
            >
              {/* Glow */}
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/5 blur-2xl transition-all group-hover:bg-white/[0.08]" />

              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{ach.icon}</span>
                <div>
                  <span className="font-mono text-xs text-white/50">{ach.year}</span>
                  <h3 className="mb-1 mt-0.5 text-base font-semibold" style={{ color: 'var(--text)' }}>
                    {ach.title}
                  </h3>
                  <p className="mb-2 text-xs text-white/60">{ach.org}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {ach.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
