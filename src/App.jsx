import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InkSplash from './components/ui/ink-splash';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-primary min-h-screen selection:bg-accent/30 selection:text-accent">
      <InkSplash
        roles={['Full Stack', 'MERN', 'Developer']}
        first="SASI"
        last="KUMAR"
        accent="#50C878"
        onComplete={() => setIntroDone(true)}
      />

      <div className="bg-gradient-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
      </div>

      <Navbar scrolled={scrolled} />

      <main className="relative z-10">
        <Hero introReady={introDone} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
