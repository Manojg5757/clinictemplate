'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function About() {
  const { about } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const el = sectionRef.current;
      gsap.fromTo(
        el.querySelector('.about-text'),
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );
      gsap.fromTo(
        el.querySelector('.about-image'),
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );
    };
    initGsap();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="about-text">
            <span className="section-badge">{about.badge}</span>
            <h2 className="section-title mb-6">{about.title}</h2>
            <p className="section-desc mb-8">{about.description}</p>

            <ul className="space-y-3 mb-8">
              {about.bullets.map((b, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>

            <a href={about.ctaLink} className="btn-primary">
              {about.ctaText}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Image */}
          <div className="about-image relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {about.image ? (
                <img
                  src={about.image}
                  alt={about.imageAlt}
                  className="w-full h-[480px] object-cover"
                />
              ) : (
                <div className="w-full h-[480px] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <svg className="w-32 h-32 text-primary/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -left-6 bg-primary rounded-2xl px-6 py-5 shadow-xl text-white text-center">
              <p className="font-heading font-bold text-4xl">{about.badge2.years}</p>
              <p className="text-white/80 text-sm mt-1 leading-tight max-w-[80px]">{about.badge2.label}</p>
            </div>

            {/* Decorative shape */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary/20 rounded-full pointer-events-none" />
            <div className="absolute -top-8 -right-8 w-12 h-12 bg-secondary/30 rounded-full pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
