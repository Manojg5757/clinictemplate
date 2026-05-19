'use client';
import { useEffect, useRef } from 'react';
import { clinicConfig } from '../../clinic.config';

export default function Appointment() {
  const { appointment } = clinicConfig;
  const sectionRef = useRef(null);

  useEffect(() => {
    const initGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        sectionRef.current.querySelector('.appt-image'),
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
      gsap.fromTo(
        sectionRef.current.querySelector('.appt-form'),
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
    };
    initGsap();
  }, []);

  const inputClass =
    'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-white';

  return (
    <section id="appointment" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title">{appointment.title}</h2>
          <p className="section-desc mx-auto max-w-lg">{appointment.subtitle}</p>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Doctor Image */}
          <div className="appt-image relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              {appointment.image ? (
                <img
                  src={appointment.image}
                  alt={appointment.imageAlt}
                  className="w-full h-[500px] object-cover"
                />
              ) : (
                <div className="w-full h-[500px] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <svg className="w-32 h-32 text-primary/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary/15 rounded-full pointer-events-none" />
          </div>

          {/* Form */}
          <div className="appt-form bg-white rounded-3xl shadow-xl p-8">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">First Name</label>
                  <input type="text" placeholder="John" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Last Name</label>
                  <input type="text" placeholder="Doe" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Email</label>
                  <input type="email" placeholder="john@example.com" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Phone</label>
                  <input type="tel" placeholder="+1 234 567 890" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Date</label>
                  <input type="date" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Department</label>
                  <select className={inputClass}>
                    <option value="">Select Department</option>
                    {appointment.departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Message</label>
                <textarea
                  rows={3}
                  placeholder="Describe your symptoms or concerns..."
                  className={inputClass + ' resize-none'}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-green-200 text-sm tracking-wide mt-2"
              >
                {appointment.ctaText}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
