import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Apps from './components/Apps';
import { ApproachSection, AboutSection, ServicesSection, ImpactSection } from './components/Sections';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <TrustStrip />
        <Apps />
        <ApproachSection />
        <AboutSection />
        <ServicesSection />
        <ImpactSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
