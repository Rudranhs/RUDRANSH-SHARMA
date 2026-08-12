import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeOverview from './components/HomeOverview';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import HorizontalShowcase from './components/HorizontalShowcase';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Achievements from './components/Achievements';
import CurrentFocus from './components/CurrentFocus';
import Contact from './components/Contact';
import Footer from './components/Footer';

function PortfolioApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSinglePageMode, setIsSinglePageMode] = useState(false);

  // Scroll to top whenever active tab changes in Page View mode
  useEffect(() => {
    if (!isSinglePageMode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTab, isSinglePageMode]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
  };

  const handleToggleMode = () => {
    setIsSinglePageMode(!isSinglePageMode);
  };

  return (
    <div className="relative min-h-screen bg-[#030303] dark:bg-[#030303] text-gray-100 dark:text-gray-100 font-sans selection:bg-cyan-500 selection:text-black antialiased overflow-x-hidden transition-colors duration-500">
      {/* Desktop Custom Fluid Cursor */}
      <CustomCursor />

      {/* Floating Navigation */}
      <Navbar 
        activeTab={activeTab} 
        onSelectTab={handleSelectTab}
        isSinglePageMode={isSinglePageMode}
        onToggleMode={handleToggleMode}
      />

      {/* Main Content Render */}
      <main>
        {isSinglePageMode ? (
          /* Full Continuous Scroll View Mode */
          <>
            <Hero onNavigate={handleSelectTab} />
            <About />
            <Skills />
            <Projects />
            <HorizontalShowcase />
            <Education />
            <Certificates />
            <Achievements />
            <CurrentFocus />
            <Contact />
          </>
        ) : (
          /* Dedicated Page-by-Page View Mode */
          <>
            {/* HOME PAGE */}
            {activeTab === 'home' && (
              <>
                <Hero onNavigate={handleSelectTab} />
                <HomeOverview onNavigate={handleSelectTab} />
              </>
            )}

            {/* ABOUT PAGE */}
            {activeTab === 'about' && (
              <>
                <div className="pt-16">
                  <About />
                  <Education />
                </div>
              </>
            )}

            {/* SKILLS PAGE */}
            {activeTab === 'skills' && (
              <>
                <div className="pt-16">
                  <Skills />
                </div>
              </>
            )}

            {/* PROJECTS PAGE */}
            {activeTab === 'projects' && (
              <>
                <div className="pt-16">
                  <Projects />
                  <HorizontalShowcase />
                </div>
              </>
            )}

            {/* CERTIFICATES PAGE */}
            {activeTab === 'certificates' && (
              <>
                <div className="pt-16">
                  <Certificates />
                  <Education />
                </div>
              </>
            )}

            {/* ACHIEVEMENTS PAGE */}
            {activeTab === 'achievements' && (
              <>
                <div className="pt-16">
                  <Achievements />
                </div>
              </>
            )}

            {/* CONTACT PAGE */}
            {activeTab === 'contact' && (
              <>
                <div className="pt-16">
                  <Contact />
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
