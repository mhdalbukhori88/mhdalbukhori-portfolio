import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/skills';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import * as Icons from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Skills & Technologies
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {skills.map((skillGroup, index) => {
            // Dynamically resolve icon from Lucide React
            const IconComponent = Icons[skillGroup.icon] || Icons.Code;
            
            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card 
                  className="p-6 h-full flex flex-col items-start bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/40 dark:border-slate-700/40 hover:border-accent hover:dark:border-blue-500/30"
                  hover={true}
                >
                  
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-5 text-slate-900 dark:text-white">
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900 text-accent border border-slate-200/30 dark:border-slate-700/50 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold font-heading tracking-tight text-left">
                      {skillGroup.category}
                    </h3>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mt-auto w-full justify-start">
                    {skillGroup.items.map((item) => (
                      <Badge 
                        key={item} 
                        variant="default"
                        className="text-[11px] py-1 px-2.5 font-medium select-none bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>

                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
