import { site } from '@/site';

export default function Footer() {
  return (
    <footer className="border-t py-8 px-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
          © {new Date().getFullYear()} <span style={{ color: 'var(--text)' }}>{site.name}</span>. All rights reserved.
        </p>
        <p className="font-mono text-sm" style={{ color: 'var(--text-dim)' }}>
          Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
