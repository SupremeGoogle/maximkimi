import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Components
import Navigation from './components/Navigation';
import Particles from './components/Particles';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Contacts from './sections/Contacts';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      // Cleanup all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#1a3d2e] overflow-x-hidden">
      {/* Global Particles Background */}
      <Particles />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
