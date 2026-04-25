import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import PageTransition from './components/PageTransition';
import Links from './components/Links';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Sync Theme with System Class (Locked to Dark)
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Reset scroll position on section change for a clean entry
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return <Hero />;
      case 'about': return <About />;
      case 'portfolio': return <Portfolio />;
      case 'contact': return <Contact />;
      case 'links': return <Links />;
      default: return <Hero />;
    }
  };

  return (
    <div className="selection:bg-accent selection:text-white">
      <CustomCursor />

      <main className="min-h-screen relative bg-black transition-colors duration-700 ease-in-out">
        <AnimatePresence mode="wait">
          <PageTransition key={activeSection}>
            {renderSection()}
          </PageTransition>
        </AnimatePresence>
      </main>

      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isDarkMode={true}
        toggleTheme={() => {}}
      />
    </div>
  );
}


export default App;