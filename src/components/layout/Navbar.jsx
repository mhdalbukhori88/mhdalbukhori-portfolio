import React, { useState } from 'react';
import { personal } from '../../data/personal';
import Button from '../ui/Button';
import { Menu, X, Sun, Moon, FileText } from 'lucide-react';

export default function Navbar({ isDarkMode, toggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo initials + name */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-accent text-white font-heading font-bold text-sm flex items-center justify-center tracking-wider transition-transform duration-300 group-hover:scale-105">
            {personal.initials}
          </div>
          <span className="font-heading font-semibold text-base text-slate-900 dark:text-white tracking-tight hidden sm:block">
            {personal.name}
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-accent dark:text-slate-400 dark:hover:text-white transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop actions (CV + Theme) */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-white rounded-xl bg-slate-50 dark:bg-slate-800 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Button
            href={personal.cv}
            variant="outline"
            size="sm"
            icon={FileText}
            download="Mhd_Al_Bukhori_CV.pdf"
          >
            Download CV
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleDarkMode}
            className="p-2 text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-white rounded-xl bg-slate-50 dark:bg-slate-800 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-600 hover:text-accent dark:text-slate-400 dark:hover:text-white rounded-xl bg-slate-50 dark:bg-slate-800 transition-all duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-white dark:bg-slate-900 flex flex-col px-6 py-8 gap-6 border-t border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 lg:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-800 dark:text-slate-200 hover:text-accent dark:hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
            <Button
              href={personal.cv}
              variant="outline"
              size="md"
              icon={FileText}
              download="Mhd_Al_Bukhori_CV.pdf"
              onClick={() => setIsOpen(false)}
              className="w-full"
            >
              Download CV
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
