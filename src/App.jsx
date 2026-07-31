import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import MouseFollower from './components/MouseFollower';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Statistics from './components/Statistics';
import Playground from './components/Playground';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="relative bg-light dark:bg-dark text-darker dark:text-light transition-colors duration-300">
      <MouseFollower />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Statistics />
        <Playground />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;