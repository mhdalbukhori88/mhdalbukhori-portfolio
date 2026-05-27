import React from 'react';
import { personal } from '../../data/personal';
import { Github, Linkedin, Instagram, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn' },
    { icon: Github, href: personal.github, label: 'GitHub' },
    { icon: Instagram, href: personal.instagram, label: 'Instagram' },
  ];

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50 py-12 md:py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Logo column */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent text-white font-heading font-bold text-sm flex items-center justify-center tracking-wider">
                {personal.initials}
              </div>
              <span className="font-heading font-semibold text-lg text-slate-900 dark:text-white tracking-tight">
                {personal.name}
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Building digital solutions, one line at a time. Empowering businesses through premium fullstack development and strategic technological infrastructure.
            </p>
          </div>

          {/* Quick links */}
          <div className="col-span-1 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact / Socials */}
          <div className="col-span-1 flex flex-col gap-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">
              Connect With Me
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-white hover:bg-accent dark:bg-slate-900 text-slate-500 hover:text-white dark:text-slate-400 dark:hover:text-white border border-slate-200/50 dark:border-slate-800/50 hover:border-accent dark:hover:border-accent shadow-sm transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            <div className="text-xs text-slate-400">
              Medan, North Sumatra, Indonesia
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 text-center sm:text-right">
            Built with React & Antigravity &bull; Deployed on Vercel
          </p>
        </div>

      </div>
    </footer>
  );
}
