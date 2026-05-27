import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Education & Certifications
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* Card 1: Formal Education */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <Card 
              className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/40 dark:border-slate-700/40 h-full flex flex-col items-start"
              hover={true}
            >
              <div className="flex items-center gap-3 mb-6 text-slate-900 dark:text-white">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-accent border border-slate-200/30 dark:border-slate-700/50 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-heading tracking-tight">
                  Formal Education
                </h3>
              </div>

              {/* TODO: Add university name, degree, year */}
              {/* Educational Node 1 */}
              <div className="flex flex-col items-start text-left border-l-2 border-accent/20 pl-4 py-1 relative w-full">
                <span className="absolute -left-[6px] top-2 flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-1.5">
                  <Calendar className="w-3.5 h-3.5" /> 2020 – 2024
                </span>
                
                <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                  Bachelor of Computer Science / Information Technology
                </h4>
                
                <p className="text-sm font-semibold text-accent mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> University of North Sumatra (USU)
                </p>
                
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  Focusing on core software engineering systems, database design, network architecture, and modern algorithm formulations. Completed academic projects centering around fullstack integration.
                </p>
              </div>

              <div className="mt-6 text-xs text-slate-400 italic text-left w-full border-t border-slate-200/50 dark:border-slate-700/50 pt-4">
                // TODO: Replace with your actual university degree, major, and graduation year details.
              </div>
            </Card>
          </motion.div>

          {/* Card 2: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card 
              className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/40 dark:border-slate-700/40 h-full flex flex-col items-start"
              hover={true}
            >
              <div className="flex items-center gap-3 mb-6 text-slate-900 dark:text-white">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-accent border border-slate-200/30 dark:border-slate-700/50 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-heading tracking-tight">
                  Professional Certifications
                </h3>
              </div>

              {/* TODO: Add your real certifications */}
              <div className="space-y-5 text-left w-full">
                
                <div className="flex items-start gap-3 border-l-2 border-accent/20 pl-4 py-1 relative">
                  <span className="absolute -left-[6px] top-2 flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                      Fullstack Web Developer Specialist
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5">
                      Issued by National / Global Tech Authorities &bull; 2023
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-l-2 border-accent/20 pl-4 py-1 relative">
                  <span className="absolute -left-[6px] top-2 flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                      Android Native App Development Certification
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5">
                      Issued by Google Authorized Training Partner &bull; 2022
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-l-2 border-accent/20 pl-4 py-1 relative">
                  <span className="absolute -left-[6px] top-2 flex h-2.5 w-2.5 rounded-full bg-accent"></span>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                      Advanced Digital Marketing & SEO Accreditation
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5">
                      Issued by HubSpot Academy / Meta Blueprint &bull; 2022
                    </span>
                  </div>
                </div>

              </div>

              <div className="mt-auto text-xs text-slate-400 italic text-left w-full border-t border-slate-200/50 dark:border-slate-700/50 pt-4">
                // TODO: Replace with your actual certifications and credentials.
              </div>
            </Card>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
