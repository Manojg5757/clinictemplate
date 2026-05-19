'use client';
import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Testimonial() {
  const { testimonials } = clinicConfig;
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef(null);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.items.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.items.length - 1 ? 0 : c + 1));

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelectorAll('.testimonial-inner > *'),
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );
    };
    initGsap();
  }, []);

  const item = testimonials.items[current];

  return (
    <section ref={sectionRef} className="py-24" style={{ background: '#0D2137' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="testimonial-inner grid md:grid-cols-2 gap-16 items-center">
          {/* Left: title */}
          <div>
            <span className="section-badge !bg-white/10 !text-primary">Testimonials</span>
            <h2 className="font-heading font-bold text-4xl text-white leading-tight mt-2">
              {testimonials.title}
            </h2>

            {/* Navigation arrows */}
            <div className="flex gap-3 mt-10">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: testimonial card */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: item.rating }).map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="text-white/80 leading-relaxed text-lg italic mb-6">
              &ldquo;{item.text}&rdquo;
            </p>

            {/* Patient */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              {item.avatar ? (
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center text-white font-bold text-lg">
                  {item.name[0]}
                </div>
              )}
              <div>
                <p className="font-heading font-semibold text-white">{item.name}</p>
                <p className="text-white/50 text-sm">{item.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
