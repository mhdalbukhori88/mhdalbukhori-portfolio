import React from 'react';
import { motion } from 'framer-motion';
import { personal } from '../../data/personal';
import Card from '../ui/Card';
import { MapPin, Mail, Phone, Calendar, Laptop, Sparkles } from 'lucide-react';

export default function About() {
  const quickFacts = [
    { icon: MapPin, label: "Location", value: personal.location },
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { icon: Sparkles, label: "Status", value: "Open to Work", highlight: true },
    { icon: Laptop, label: "Work Type", value: personal.workType.join(" / ") },
    { icon: Calendar, label: "Availability", value: personal.availability },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-12 md:mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            A developer who builds things that matter
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Panel - Bio Narrative */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed text-left"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <p>
              I'm <strong className="text-slate-900 dark:text-white font-semibold">{personal.name}</strong>, a Fullstack Web Developer and Software Engineer based in Medan, North Sumatra, Indonesia. I specialize in building modern, scalable web applications from frontend to backend.
            </p>
            <p>
              Currently serving as <strong className="text-slate-900 dark:text-white font-semibold">IT Operations & Programmer</strong> at Rana Platform, a growing startup where I handle both technical infrastructure and product development. I also actively work as a Freelance Web Developer, helping businesses build their digital presence and custom systems.
            </p>
            <p>
              Beyond development, I'm deeply passionate about AI, data analytics, digital marketing, and graphic design — giving me a unique full-spectrum view of technology and business, allowing me to bridge the gap between technical complexity and real-world commercial objectives.
            </p>
          </motion.div>

          {/* Right Panel - Quick Facts Card */}
          <motion.div 
            className="lg:col-span-5 w-full"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card 
              className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/40 dark:border-slate-700/40"
              hover={false}
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading mb-6 tracking-tight flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-700/50 pb-4">
                Quick Facts
              </h3>
              
              <div className="space-y-4">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="flex items-start gap-4 text-left">
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-900 text-slate-500 border border-slate-200/30 dark:border-slate-700/50 shrink-0">
                        <Icon className="w-4 h-4 text-accent" />
                      </div>
                      
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">
                          {fact.label}
                        </span>
                        {fact.href ? (
                          <a 
                            href={fact.href}
                            className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                          >
                            {fact.value}
                          </a>
                        ) : (
                          <span className={`text-sm font-semibold ${fact.highlight ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                            {fact.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </Card>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
