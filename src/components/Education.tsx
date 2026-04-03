'use client';

const education = [
  {
    degree: 'Bachelor of Engineering – Computer Science',
    institution: 'L.J. Institute of Engineering and Technology',
    period: '2017 – 2021',
    grade: 'First Class',
    icon: '🎓',
    highlights: ['Data Structures & Algorithms', 'Operating Systems', 'Database Management', 'Software Engineering'],
  },
  {
    degree: 'Higher Secondary Education (Science)',
    institution: "St. Xavier's High School",
    period: '2015 – 2017',
    grade: 'Distinction',
    icon: '📚',
    highlights: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-2 font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
            03. education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <div key={i} className="rounded-xl p-6 card-hover flex gap-5 border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-4xl flex-shrink-0">{edu.icon}</div>
              <div className="flex-1">
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text)' }}>{edu.degree}</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {edu.institution}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono block" style={{ color: 'var(--text-dim)' }}>{edu.period}</span>
                    <span className="mt-1 block text-xs text-white/60">{edu.grade}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {edu.highlights.map((h) => (
                    <span key={h} className="text-xs px-2 py-1 rounded border font-mono" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}>
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
