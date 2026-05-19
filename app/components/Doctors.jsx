'use client';
import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../../clinic.config';

const SocialIcon = ({ platform }) => {
  const paths = {
    facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    twitter:  'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
    linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
      <path d={paths[platform]} />
    </svg>
  );
};

export default function Doctors() {
  const { doctors } = clinicConfig;
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  const total = doctors.items.length;

  const navigate = async (dir) => {
    if (animating) return;
    setAnimating(true);
    setDirection(dir);

    const { gsap } = await import('gsap');
    const card = cardRef.current;
    const outX = dir === 'next' ? -80 : 80;

    await gsap.to(card, { opacity: 0, x: outX, duration: 0.3, ease: 'power2.in' });

    setCurrent((c) => {
      if (dir === 'next') return (c + 1) % total;
      return (c - 1 + total) % total;
    });

    gsap.fromTo(card,
      { opacity: 0, x: -outX },
      { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out', onComplete: () => setAnimating(false) }
    );
  };

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelectorAll('.doctors-header > *, .doctors-nav, .doctors-dots'),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );
    };
    initGsap();
  }, []);

  const doc = doctors.items[current];

  return (
    <section id="doctors" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="doctors-header text-center mb-14">
          <span className="section-badge">{doctors.badge}</span>
          <h2 className="section-title">{doctors.title}</h2>
          <p className="section-desc mx-auto max-w-lg">{doctors.subtitle}</p>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-6" />
        </div>

        {/* Carousel */}
        <div className="flex flex-col items-center">
          {/* Card */}
          <div ref={cardRef} className="w-full max-w-4xl">
            <div className="grid md:grid-cols-5 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Image panel */}
              <div className="md:col-span-2 relative overflow-hidden min-h-[340px]">
                {doc.image ? (
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top absolute inset-0"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <svg className="w-24 h-24 text-primary/30" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                    </svg>
                  </div>
                )}
                {/* Specialty tag overlay */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {doc.specialty}
                  </span>
                </div>
              </div>

              {/* Info panel */}
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <p className="text-primary font-semibold text-sm mb-1 tracking-wide uppercase">{doc.specialty}</p>
                <h3 className="font-heading font-bold text-3xl text-dark mb-2">{doc.name}</h3>

                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span className="text-gray-500 text-sm">{doc.experience}</span>
                </div>

                <p className="text-gray-500 leading-relaxed mb-8">{doc.bio}</p>

                {/* Social */}
                <div className="flex gap-3">
                  {Object.entries(doc.social).map(([platform, href]) => (
                    <a
                      key={platform}
                      href={href}
                      className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all duration-300"
                      aria-label={platform}
                    >
                      <SocialIcon platform={platform} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="doctors-nav flex items-center gap-6 mt-8">
            <button
              onClick={() => navigate('prev')}
              disabled={animating}
              className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 disabled:opacity-40"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Count indicator */}
            <span className="font-heading font-bold text-dark">
              <span className="text-primary text-xl">{String(current + 1).padStart(2, '0')}</span>
              <span className="text-gray-300 mx-1">/</span>
              <span className="text-gray-400">{String(total).padStart(2, '0')}</span>
            </span>

            <button
              onClick={() => navigate('next')}
              disabled={animating}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-all duration-300 disabled:opacity-40 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div className="doctors-dots flex gap-2 mt-4">
            {doctors.items.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 'next' : 'prev'); navigate(i > current ? 'next' : 'prev'); }}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
