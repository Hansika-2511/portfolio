'use client';

import { useEffect, useState } from 'react';

const navLinks = ['Home', 'About', 'Experience', 'Education', 'Contact'] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-[clamp(0.75rem,3vw,5rem)] pt-4 sm:pt-6">
      <div
        className={`flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/25 px-4 py-2 shadow-[0_0_48px_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150 sm:gap-x-5 sm:gap-y-0 sm:px-6 sm:py-3 md:gap-x-7 md:px-8 ${
          scrolled ? 'bg-black/55' : 'bg-black/35'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link}
            type="button"
            onClick={() => scrollToSection(link)}
            className="whitespace-nowrap text-xs font-medium text-white transition-opacity hover:opacity-100 sm:text-sm md:text-base"
            style={{ opacity: 0.95 }}
          >
            {link}
          </button>
        ))}
      </div>
    </nav>
  );
}
