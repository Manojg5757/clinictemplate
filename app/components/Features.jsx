'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

const icons = {
  tooth: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
      <path d="M11.5 2C8.46 2 6 4.46 6 7.5c0 .95.26 1.83.7 2.6-.25.59-.46 1.2-.62 1.83L5.5 14c-.28 1.11-.5 2.23-.5 3 0 2.21 1.12 4 2.5 4s2.5-1.79 2.5-4c0-.55.45-1 1-1s1 .45 1 1c0 2.21 1.12 4 2.5 4s2.5-1.79 2.5-4c0-.77-.22-1.89-.5-3l-.58-2.07c-.16-.63-.37-1.24-.62-1.83.44-.77.7-1.65.7-2.6C18 4.46 15.54 2 12.5 2h-1z" />
    </svg>
  ),
  smile: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  ambulance: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5zm8-1v-2h-2v2H9v2h2v2h2v-2h2v-2h-2z" />
    </svg>
  ),
};

export default function Features() {
  const { features } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelectorAll('.feature-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
    };
    initGsap();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-16 shadow-lg relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item, i) => (
            <div
              key={i}
              className="feature-card flex flex-col items-center text-center group p-6 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-white transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: item.color }}
              >
                {icons[item.icon] || icons.heart}
              </div>
              <h3 className="font-heading font-semibold text-dark text-base mb-1">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
