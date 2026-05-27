import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import { personal } from './data/personal';
import { FileText, ArrowUp } from 'lucide-react';

export default function App() {
  // Global theme state synced with localStorage and prefers-color-scheme
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for Scroll-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update DOM class when theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f172a] text-slate-900 dark:text-[#f1f5f9] transition-colors duration-300">
      
      {/* Structural Layout */}
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="print-container max-w-7xl mx-auto">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* 1. Floating Download CV Button (Bottom Right) */}
      <a
        href={personal.cv}
        download="Mhd_Al_Bukhori_CV.pdf"
        className="fixed bottom-6 right-6 z-40 bg-accent hover:bg-accent-hover text-white p-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center cv-float no-print group"
        aria-label="Download CV"
      >
        <FileText className="w-6 h-6 shrink-0" />
        <span className="max-w-0 overflow-hidden font-heading font-bold text-xs uppercase tracking-wider group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 whitespace-nowrap">
          Download CV
        </span>
      </a>

      {/* 2. Scroll to Top Button (Bottom Right, positioned above the CV button if both are shown) */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-45 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-accent dark:hover:text-white p-3 rounded-full border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center back-to-top no-print"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
