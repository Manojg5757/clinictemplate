/**
 * CLINIC TEMPLATE CONFIG
 * ─────────────────────────────────────────────────────────────
 * Edit values below to customize the website for any clinic.
 * Images: use a URL string (https://... or /images/...) or null
 *         to use the built-in CSS placeholder.
 * ─────────────────────────────────────────────────────────────
 */

export const clinicConfig = {

  // ── Branding ────────────────────────────────────────────────
  name: 'BhaktiVedanta',
  tagline: 'Best and Affordable Healthcare',
  description: 'Providing quality healthcare services with compassion and expertise since 2008.',

  // ── Contact Info ────────────────────────────────────────────
  contact: {
    phone: '+1 (800) 123-4567',
    email: 'info@medtech.com',
    address: '123 Health Street, Medical City, MC 12345',
    hours: 'Mon – Sat: 8:00 AM – 8:00 PM',
    emergency: '24/7 Emergency Service Available',
  },

  // ── Navigation ──────────────────────────────────────────────
  nav: {
    links: [
      { label: 'Home',    href: '/' },
      { label: 'About',   href: '#about' },
      { label: 'Doctors', href: '#doctors' },
      { label: 'Services',href: '#services' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaText: 'Book Now',
    ctaLink: '#appointment',
  },

  // ── Hero Section ────────────────────────────────────────────
  hero: {
    badge: 'Healthy Family',
    title: 'We are Providing Best and Affordable Healthcare',
    description:
      'Our goal is to deliver quality care in a compassionate, respectful and responsive manner that demonstrates our commitment to your health and wellbeing.',
    ctaPrimary:   { text: 'Get Appointment', href: '#appointment' },
    ctaSecondary: { text: 'Learn More',      href: '#about' },
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    imageAlt: 'Healthcare Professional',
  },

  // ── Services / Features Strip ───────────────────────────────
  features: [
    {
      icon: 'tooth',
      title: 'Best Care',
      description: 'Best Care for your body and soul with our expert medical team.',
      color: '#2DBD8F',
    },
    {
      icon: 'smile',
      title: 'Happy Patients',
      description: 'We have helped thousands of patients regain their health.',
      color: '#F7941D',
    },
    {
      icon: 'heart',
      title: 'Health Solution',
      description: 'Comprehensive health solutions tailored to your needs.',
      color: '#2DBD8F',
    },
    {
      icon: 'ambulance',
      title: 'Ambulance 24h',
      description: 'Round-the-clock emergency ambulance services.',
      color: '#F7941D',
    },
  ],

  // ── About Section ───────────────────────────────────────────
  about: {
    badge: 'Doctor Profile',
    title: 'Our Quality System is Ready to Help You!',
    description:
      'We are committed to providing exceptional healthcare services with a team of experienced, board-certified doctors and state-of-the-art facilities.',
    bullets: [
      'Qualified & Board-Certified Doctors',
      'Advanced Diagnostic Equipment',
      '24/7 Patient Support Line',
      'Same-Day Emergency Services',
    ],
    ctaText: 'Get Started',
    ctaLink: '#appointment',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=540&q=80',
    imageAlt: 'Our Doctor',
    badge2: {
      years: '15+',
      label: 'Years of Experience',
    },
  },

  // ── Promo Banner ────────────────────────────────────────────
  banner: {
    title: 'Protective Gears for Covid Protection',
    subtitle: "Don't miss it!",
    description:
      'Stay safe with our premium protective equipment. Quality guaranteed and medically approved.',
    ctaText: 'Shop Now',
    ctaLink: '#',
    image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&q=80',
    imageAlt: 'Protective Equipment',
  },

  // ── Stats Section ───────────────────────────────────────────
  stats: {
    tagline: 'A Healing Touch to Heal you Completely.',
    description:
      'Our dedicated team of specialists provides world-class medical care with compassion and expertise.',
    items: [
      { number: 814,  suffix: '+', label: 'Happy Clients'       },
      { number: 522,  suffix: '+', label: 'Qualified Doctors'   },
      { number: 99,   suffix: '%', label: 'Success Rate'        },
      { number: 96,   suffix: '%', label: 'Patient Satisfaction'},
    ],
  },

  // ── Doctors Carousel ────────────────────────────────────────
  doctors: {
    badge: 'Our Specialists',
    title: 'Meet Our Expert Doctors',
    subtitle: 'Board-certified specialists dedicated to your health and wellbeing',
    items: [
      {
        name: 'Dr. Sarah Johnson',
        specialty: 'Cardiologist',
        experience: '15 Years Experience',
        bio: 'Dr. Johnson is a leading cardiologist specializing in preventive cardiology and heart disease management. She completed her fellowship at Johns Hopkins Medical Center.',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&q=80',
        social: { facebook: '#', twitter: '#', linkedin: '#' },
      },
      {
        name: 'Dr. Michael Chen',
        specialty: 'Neurologist',
        experience: '12 Years Experience',
        bio: 'Dr. Chen specializes in neurological disorders and brain health. His research on minimally invasive neurosurgery techniques has been published in leading medical journals.',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80',
        social: { facebook: '#', twitter: '#', linkedin: '#' },
      },
      {
        name: 'Dr. Emily Roberts',
        specialty: 'Pediatrician',
        experience: '10 Years Experience',
        bio: 'Dr. Roberts brings warmth and expertise to pediatric care. She is passionate about preventive medicine and child development, ensuring every child gets the best start in life.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&q=80',
        social: { facebook: '#', twitter: '#', linkedin: '#' },
      },
    ],
  },

  // ── Why Choose Us ───────────────────────────────────────────
  whyUs: {
    badge: 'Why Choose Us',
    title: 'We Put Your Health First, Always',
    subtitle: 'Everything we do is designed around delivering the best possible care experience.',
    items: [
      {
        icon: 'shield',
        title: 'Board-Certified Experts',
        description: 'Every doctor on our team holds board certification in their specialty with years of clinical experience.',
        color: '#2DBD8F',
      },
      {
        icon: 'clock',
        title: '24/7 Availability',
        description: 'Medical emergencies don\'t wait. Our team is available around the clock for urgent care needs.',
        color: '#F7941D',
      },
      {
        icon: 'tech',
        title: 'Advanced Technology',
        description: 'State-of-the-art diagnostic and treatment equipment ensures accurate diagnosis and effective treatment.',
        color: '#2DBD8F',
      },
      {
        icon: 'price',
        title: 'Transparent Pricing',
        description: 'No hidden fees. We believe quality healthcare should be accessible and clearly priced for everyone.',
        color: '#F7941D',
      },
      {
        icon: 'heart',
        title: 'Patient-Centered Care',
        description: 'Your comfort and wellbeing guide every decision we make. We listen before we treat.',
        color: '#2DBD8F',
      },
      {
        icon: 'check',
        title: 'Proven Track Record',
        description: 'Over 800 satisfied patients and a 99% success rate speak to the quality of our care.',
        color: '#F7941D',
      },
    ],
  },

  // ── Appointment Section ─────────────────────────────────────
  appointment: {
    title: 'Book An Appointment',
    subtitle: 'Schedule your visit with our specialists today',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&q=80',
    imageAlt: 'Doctor',
    departments: [
      'General Medicine',
      'Dental Care',
      'Cardiology',
      'Neurology',
      'Orthopedics',
      'Pediatrics',
      'Gynecology',
    ],
    ctaText: 'Book Appointment',
  },

  // ── Testimonials ────────────────────────────────────────────
  testimonials: {
    title: 'What Our Patients Say About Our Services',
    items: [
      {
        name: 'Victoria Sullivan',
        role: 'Patient',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 5,
        text: 'The care I received was absolutely outstanding. The doctors are knowledgeable, the staff is friendly, and the facility is immaculate. I highly recommend their services to everyone looking for quality healthcare.',
      },
      {
        name: 'Michael Thompson',
        role: 'Patient',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 5,
        text: 'Exceptional medical service! The team went above and beyond to ensure my comfort and recovery. The appointment booking system is seamless and the waiting time is minimal.',
      },
      {
        name: 'Sarah Johnson',
        role: 'Patient',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 5,
        text: 'I have been a patient here for three years and the quality of care is consistently excellent. The doctors listen, explain clearly, and follow up diligently. Truly a world-class facility.',
      },
    ],
  },

  // ── App Download Section ────────────────────────────────────
  appDownload: {
    badge: 'Download Now',
    title: 'Download the Medtech Mobile App',
    description:
      'Get instant access to your health records, appointment booking, teleconsultations, and prescription management right from your smartphone.',
    googlePlay: { text: 'Get it on\nGoogle Play', link: '#' },
    appStore:   { text: 'Download on\nApp Store',   link: '#' },
  },

  // ── Newsletter ──────────────────────────────────────────────
  newsletter: {
    title: 'Subscribe to our Newsletter',
    subtitle: 'Get the latest health tips and updates delivered to your inbox',
    placeholder: 'Enter your email address',
    ctaText: 'Subscribe',
  },

  // ── Footer ──────────────────────────────────────────────────
  footer: {
    columns: [
      {
        title: 'Treatment',
        links: [
          { label: 'Dental Care',   href: '#' },
          { label: 'Cardiology',    href: '#' },
          { label: 'Neurology',     href: '#' },
          { label: 'Orthopedics',   href: '#' },
          { label: 'Pediatrics',    href: '#' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us',  href: '#about'   },
          { label: 'Our Team',  href: '#doctors' },
          { label: 'Services',  href: '#services'},
          { label: 'Contact',   href: '#contact' },
        ],
      },
      {
        title: 'Quick Links',
        links: [
          { label: 'Book Appointment', href: '#appointment' },
          { label: 'Privacy Policy',   href: '#'            },
          { label: 'Terms of Service', href: '#'            },
        ],
      },
    ],
    social: [
      { platform: 'facebook',  href: '#' },
      { platform: 'twitter',   href: '#' },
      { platform: 'instagram', href: '#' },
      { platform: 'linkedin',  href: '#' },
    ],
    copyright: '© 2025 Medtech. All rights reserved.',
  },

  // ── Theme ───────────────────────────────────────────────────
  theme: {
    primary:     '#2DBD8F',
    primaryDark: '#1A9B73',
    secondary:   '#F7941D',
    dark:        '#0F2A37',
  },
};
