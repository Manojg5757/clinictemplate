'use client';
import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Navbar() {
  const { name, nav } = clinicConfig;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      gsap.fromTo(
        navRef.current.querySelectorAll('.nav-item'),
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.3 }
      );
    };
    initGsap();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3' : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="nav-item flex items-center gap-2 font-heading font-bold text-2xl text-dark">
          <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-base font-bold">
            +
          </span>
          {name}
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {nav.links.map((link) => (
            <li key={link.label} className="nav-item">
              <a
                href={link.href}
                className="text-gray-600 font-medium hover:text-primary transition-colors duration-200 text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={nav.ctaLink}
          className="nav-item hidden md:inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark transition-all duration-300 text-sm shadow-md hover:shadow-green-200"
        >
          {nav.ctaText}
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-700 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-6 h-0.5 bg-gray-700 my-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-2.5 text-gray-600 font-medium hover:text-primary transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={nav.ctaLink}
            className="mt-3 inline-flex bg-primary text-white font-semibold px-6 py-2.5 rounded-full text-sm"
            onClick={() => setMenuOpen(false)}
          >
            {nav.ctaText}
          </a>
        </div>
      )}
    </nav>
  );
}
