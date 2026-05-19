'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Banner() {
  const { banner } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelector('.banner-img'),
        { opacity: 0, x: -40, rotate: -5 },
        { opacity: 1, x: 0, rotate: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(
        sectionRef.current.querySelector('.banner-text'),
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
    };
    initGsap();
  }, []);

  return (
    <section ref={sectionRef} className="py-20" style={{ background: '#0F2A37' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="banner-img flex justify-center">
            {banner.image ? (
              <img
                src={banner.image}
                alt={banner.imageAlt}
                className="w-72 h-72 object-cover rounded-full shadow-2xl border-4 border-white/10"
              />
            ) : (
              <div className="w-72 h-72 rounded-full bg-white/10 flex items-center justify-center">
                <svg className="w-24 h-24 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
              </div>
            )}
          </div>

          {/* Text */}
          <div className="banner-text text-white">
            <span className="inline-block bg-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              {banner.subtitle}
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-4">
              {banner.title}
            </h2>
            <p className="text-white/70 leading-relaxed mb-8 max-w-md">
              {banner.description}
            </p>
            <a
              href={banner.ctaLink}
              className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-3.5 rounded-full hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-400/30"
            >
              {banner.ctaText}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
