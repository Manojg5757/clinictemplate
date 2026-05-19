'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Stats() {
  const { stats } = clinicConfig;
  const sectionRef = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const el = sectionRef.current;

      gsap.fromTo(
        el.querySelector('.stats-text'),
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );

      gsap.fromTo(
        el.querySelectorAll('.stat-item'),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 75%' },
        }
      );

      // Counter animation
      ScrollTrigger.create({
        trigger: el,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          el.querySelectorAll('.stat-number').forEach((numEl, i) => {
            const target = stats.items[i].number;
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => { numEl.textContent = Math.round(obj.val); },
            });
          });
        },
      });
    };
    initGsap();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div className="stats-text">
            <h2 className="section-title mb-4">{stats.tagline}</h2>
            <p className="section-desc">{stats.description}</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.items.map((item, i) => (
              <div
                key={i}
                className="stat-item text-center p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-end justify-center gap-0.5">
                  <span className="stat-number font-heading font-bold text-5xl text-primary">{item.number}</span>
                  <span className="font-heading font-bold text-3xl text-secondary mb-1">{item.suffix}</span>
                </div>
                <p className="text-gray-500 text-sm mt-2 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
