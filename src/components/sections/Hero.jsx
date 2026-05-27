import React from 'react';
import { motion } from 'framer-motion';
import { personal } from '../../data/personal';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import TypeWriter from '../ui/TypeWriter';
import { FileText, ArrowRight, Briefcase } from 'lucide-react';

export default function Hero() {
  const typewriterRoles = [
    "Fullstack Web Developer",
    "Software Engineer",
    "Android Developer",
    "Digital Marketer",
    "AI Enthusiast",
    "Graphic Designer",
    "IT Operations",
    "Data Analyst"
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  };

  return (
    <section id="hero" className="relative min-h-[calc(100vh-64px)] flex items-center py-16 md:py-24 overflow-hidden bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center w-full">
        
        {/* Left Column - Details */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left"
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          {/* Status Badge */}
          <Badge 
            variant="pulse-success" 
            className="mb-6 py-1.5 px-4 text-xs font-semibold select-none border-emerald-500/20"
          >
            ✅ Open to Work — Full Time & Freelance
          </Badge>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4 font-heading">
            {personal.name}
          </h1>

          {/* Subheading / Roles Typewriter */}
          <div className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-6 min-h-[40px] flex items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400">I'm a</span>
            <TypeWriter words={typewriterRoles} speed={90} deleteSpeed={40} delay={1800} />
          </div>

          {/* Narrative bio */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-xl">
            Passionate developer with hands-on experience building scalable web applications, mobile apps, and digital solutions. Currently driving technology at <strong>{personal.currentCompany}</strong> while actively taking on freelance projects.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 mb-8 w-full sm:w-auto">
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto"
            >
              View My Projects
            </Button>
            
            <Button
              href={personal.cv}
              variant="outline"
              size="lg"
              icon={FileText}
              download="Mhd_Al_Bukhori_CV.pdf"
              className="w-full sm:w-auto"
            >
              Download CV
            </Button>
          </div>

          {/* Trust information line */}
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/50 dark:border-slate-800/50 pt-6 w-full">
            <span className="flex h-2 w-2 rounded-full bg-accent"></span>
            <span>⚡ Available for opportunities &bull; Medan, Indonesia &bull; Remote-friendly</span>
          </div>

        </motion.div>

        {/* Right Column - Portrait Frame */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
            <img 
              src={personal.profilePhoto} 
              alt={personal.name}
              className="w-full h-full object-cover object-top scale-100 hover:scale-102 transition-transform duration-500"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 bg-white dark:bg-slate-800 py-3 px-4 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700/80 flex items-center gap-2.5 animate-bounce select-none">
            <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-accent">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Current Role</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Active at {personal.currentCompany}</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
