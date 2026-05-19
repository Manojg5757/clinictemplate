'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { clinicConfig } from '../../clinic.config';

export default function Hero() {
  const { hero } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const el = sectionRef.current;

      tl.fromTo(el.querySelector('.hero-badge'),   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(el.querySelector('.hero-title'),   { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
        .fromTo(el.querySelector('.hero-desc'),    { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo(el.querySelector('.hero-buttons'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo(el.querySelector('.hero-image'),   { opacity: 0, x: 60, scale: 0.95 }, { opacity: 1, x: 0, scale: 1, duration: 0.9 }, '-=0.7');
    };
    initGsap();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-24 pb-0 flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #2DBD8F 0%, #1A9B73 100%)' }}
    >
      {/* Background decorative circles */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-20 left-40 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-40 right-60 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-end">
          {/* Text */}
          <div className="py-16">
            <div className="hero-badge inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-white/30">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              {hero.badge}
            </div>

            <h1 className="hero-title font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              {hero.title}
            </h1>

            <p className="hero-desc text-white/80 text-lg leading-relaxed max-w-md mb-8">
              {hero.description}
            </p>

            <div className="hero-buttons flex flex-wrap gap-4">
              <a href={hero.ctaPrimary.href} className="btn-primary">
                {hero.ctaPrimary.text}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href={hero.ctaSecondary.href} className="btn-outline">
                {hero.ctaSecondary.text}
              </a>
            </div>
          </div>

          {/* Doctor Image */}
          <div className="hero-image relative flex justify-center items-end self-end">
            {hero.image ? (
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute inset-x-0 bottom-0 h-4/5 bg-white/10 rounded-t-full" />
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="relative z-10 w-full object-cover object-top rounded-t-3xl"
                  style={{ maxHeight: '520px' }}
                />
              </div>
            ) : (
              <div className="w-72 h-96 bg-white/20 rounded-t-3xl flex items-center justify-center">
                <svg className="w-32 h-32 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                </svg>
              </div>
            )}
            {/* Floating card */}
            <div className="absolute bottom-8 -left-4 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3 z-20">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
              </div>
              <div>
                <p className="font-heading font-bold text-dark text-sm">500+ Doctors</p>
                <p className="text-gray-400 text-xs">Online Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
