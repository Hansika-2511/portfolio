export const site = {
  name: 'Hansika G.A',
  handle: 'HansikaGA',
  profileImage: '/profile2.jpeg',
  title: 'Hansika G.A | Portfolio',
  description:
    'Portfolio — building thoughtful, user-friendly web experiences with modern frontend tools.',
  /** Shown after “I’m ” with a typing cursor (e.g. “a Frontend Developer.”) */
  heroTypingPhrases: ['a Software Engineer.', 'Hansika G.A.'],
  heroBio:
    'A full-stack developer who builds scalable web applications with Angular, React, Node.js, and cloud infrastructure — now exploring the AI frontier.',
  social: {
    github: 'https://github.com/Hansika-2511',
    linkedin: 'https://www.linkedin.com/in/hansika-g-a-054b4025b/',
  },
  about: {
    intro:
      'A full-stack developer who builds scalable web applications with Angular, React, Node.js, and cloud infrastructure — now exploring the AI frontier.',
    body: 'I care about clean architecture, accessible UI, and shipping features that stay maintainable as products grow. I enjoy bridging design intent with solid engineering — from component libraries to APIs and deployment.',
    closing:
      'I keep up with frontend tooling, performance, and how AI can support — not replace — thoughtful development. Always open to teams that value craft, clarity, and iteration.',
    highlights: [
      {
        title: 'Frontend & UI',
        desc: 'React, Angular, TypeScript, responsive layouts, and polished UX.',
      },
      {
        title: 'Backend & APIs',
        desc: 'Node.js, REST services, and integration with databases & auth.',
      },
      {
        title: 'Cloud & delivery',
        desc: 'AWS, containers, CI-minded workflows, and production-minded code.',
      },
    ],
    techChips: ['Angular', 'React', 'Node.js', 'TypeScript', 'AWS', 'REST'],
  },
} as const;
