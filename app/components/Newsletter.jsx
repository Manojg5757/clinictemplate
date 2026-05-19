'use client';
import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Newsletter() {
  const { newsletter } = clinicConfig;
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelector('.newsletter-inner'),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
    };
    initGsap();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section ref={sectionRef} className="py-20" style={{ background: 'linear-gradient(135deg, #2DBD8F 0%, #1A9B73 100%)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="newsletter-inner">
          <h2 className="font-heading font-bold text-4xl text-white mb-3">{newsletter.title}</h2>
          <p className="text-white/80 mb-8">{newsletter.subtitle}</p>

          {submitted ? (
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6 text-white font-semibold text-lg border border-white/30">
              Thank you for subscribing! 🎉
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={newsletter.placeholder}
                required
                className="flex-1 px-5 py-4 rounded-full text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
              />
              <button
                type="submit"
                className="bg-secondary text-white font-semibold px-8 py-4 rounded-full hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-300/40 whitespace-nowrap"
              >
                {newsletter.ctaText}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
