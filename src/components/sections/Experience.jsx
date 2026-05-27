import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../../data/experience';
import Timeline, { TimelineItem } from '../ui/Timeline';

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-slate-50/40 dark:bg-slate-900/30 border-y border-slate-200/40 dark:border-slate-800/40 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Career Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Work Experience
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Timeline wrapper */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <Timeline>
            {experience.map((item, index) => (
              <TimelineItem
                key={item.company + item.role}
                title={item.role}
                company={item.company}
                duration={item.duration}
                type={item.type}
                bullets={item.bullets}
                tags={item.tags}
              />
            ))}
          </Timeline>
        </motion.div>

      </div>
    </section>
  );
}
