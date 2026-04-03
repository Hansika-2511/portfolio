'use client';

import { useEffect, useState } from 'react';

const navLinks = ['Home', 'About', 'Contact'] as const;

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
        className={`flex items-center gap-4 rounded-full border border-white/25 px-5 py-2 shadow-[0_0_48px_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150 sm:gap-8 sm:px-10 sm:py-3 md:gap-10 md:px-12 ${
          scrolled ? 'bg-black/55' : 'bg-black/35'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link}
            type="button"
            onClick={() => scrollToSection(link)}
            className="text-sm font-medium text-white transition-opacity hover:opacity-100 sm:text-base md:text-lg"
            style={{ opacity: 0.95 }}
          >
            {link}
          </button>
        ))}
      </div>
    </nav>
  );
}
