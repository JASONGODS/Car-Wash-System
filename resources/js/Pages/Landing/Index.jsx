import { globalStyles } from './styles/landing.styles';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import SectionDivider from './components/SectionDivider';
import Features from './sections/Features';
import Stats from './sections/Stats';
import HowItWorks from './sections/HowItWorks';
import Testimonials from './sections/Testimonials';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

export default function Landing() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#0a0f1e] text-white min-h-screen flex flex-col">
      <style>{globalStyles}</style>

      <Navbar scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <About />
      <SectionDivider />
      <Features />
      <SectionDivider />
      <Stats />
      <SectionDivider />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}