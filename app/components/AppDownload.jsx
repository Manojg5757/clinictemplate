'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function AppDownload() {
  const { appDownload, name } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelector('.app-phone'),
        { opacity: 0, y: 30, rotate: -5 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
      gsap.fromTo(
        sectionRef.current.querySelector('.app-text'),
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
    };
    initGsap();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Phone mockup */}
          <div className="app-phone flex justify-center">
            <div className="relative">
              {/* Phone frame */}
              <div className="w-56 h-[480px] bg-dark rounded-[3rem] shadow-2xl border-4 border-dark relative overflow-hidden">
                {/* Screen */}
                <div
                  className="absolute inset-2 rounded-[2.5rem] overflow-hidden flex flex-col"
                  style={{ background: 'linear-gradient(135deg, #2DBD8F 0%, #1A9B73 100%)' }}
                >
                  {/* Notch */}
                  <div className="flex justify-center pt-3 pb-2">
                    <div className="w-20 h-5 bg-dark rounded-full" />
                  </div>

                  {/* App UI preview */}
                  <div className="flex-1 p-4 flex flex-col gap-3">
                    <div className="bg-white/20 rounded-2xl p-3 text-white text-center">
                      <p className="font-heading font-bold text-lg">{name}</p>
                      <p className="text-xs opacity-70">Healthcare App</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {['Book', 'Doctors', 'Records', 'Chat'].map((label) => (
                        <div key={label} className="bg-white/15 rounded-xl p-2.5 text-center">
                          <div className="w-7 h-7 bg-white/30 rounded-lg mx-auto mb-1" />
                          <p className="text-white text-xs">{label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white/20 rounded-2xl p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white/30" />
                        <div>
                          <div className="h-2 bg-white/50 rounded w-20 mb-1" />
                          <div className="h-1.5 bg-white/30 rounded w-14" />
                        </div>
                      </div>
                      <div className="h-1.5 bg-white/30 rounded w-full mb-1" />
                      <div className="h-1.5 bg-white/30 rounded w-4/5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -right-12 top-16 bg-white rounded-2xl shadow-xl px-4 py-2.5 text-sm font-semibold text-dark">
                4.9 ⭐ Rating
              </div>
              <div className="absolute -left-12 bottom-20 bg-white rounded-2xl shadow-xl px-4 py-2.5 text-sm font-semibold text-dark">
                10k+ Downloads
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="app-text">
            <span className="section-badge">{appDownload.badge}</span>
            <h2 className="section-title mb-4">{appDownload.title}</h2>
            <p className="section-desc mb-8">{appDownload.description}</p>

            {/* Store buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={appDownload.googlePlay.link}
                className="flex items-center gap-3 bg-dark text-white px-6 py-3.5 rounded-2xl hover:bg-dark-2 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
              >
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.76A1 1 0 012 22.88V1.12a1 1 0 011.18-.88l11.94 6.96L3.18 23.76zM16.51 8.32l2.56 1.5-2.56 1.49V8.32zm0 7.49V13.7l2.56 1.5-2.56 1.61zm-1 .57L4.56 22l10.95-6.5V15.38v1zm0-10.76V5.62L4.56 2l10.95 6.5v-.48z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-400 leading-none">Get it on</p>
                  <p className="font-semibold text-sm leading-snug">Google Play</p>
                </div>
              </a>

              <a
                href={appDownload.appStore.link}
                className="flex items-center gap-3 bg-dark text-white px-6 py-3.5 rounded-2xl hover:bg-dark-2 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
              >
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-400 leading-none">Download on</p>
                  <p className="font-semibold text-sm leading-snug">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
