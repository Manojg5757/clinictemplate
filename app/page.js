import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Features    from './components/Features';
import About       from './components/About';
import Banner      from './components/Banner';
import Stats       from './components/Stats';
import Doctors     from './components/Doctors';
import WhyChooseUs from './components/WhyChooseUs';
import Appointment from './components/Appointment';
import Testimonial from './components/Testimonial';
import AppDownload from './components/AppDownload';
import Newsletter  from './components/Newsletter';
import Footer      from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Banner />
      <Stats />
      <Doctors />
      <WhyChooseUs />
      <Appointment />
      <Testimonial />
      <AppDownload />
      <Newsletter />
      <Footer />
    </main>
  );
}
