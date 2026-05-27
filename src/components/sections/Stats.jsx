import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Code2, Calendar, Users, Cpu } from 'lucide-react';

export default function Stats() {
  const statData = [
    {
      value: "50+",
      label: "Projects Completed",
      sub: "Web apps, mobile systems & landing hubs",
      icon: Code2,
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30"
    },
    {
      value: "3+ Years",
      label: "Professional Experience",
      sub: "Start-up IT & corporate freelance projects",
      icon: Calendar,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30"
    },
    {
      value: "20+",
      label: "Happy Clients",
      sub: "Indonesia and international companies",
      icon: Users,
      color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30"
    },
    {
      value: "10+",
      label: "Technologies Mastered",
      sub: "Across frontend, backend & AI integration",
      icon: Cpu,
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30"
    }
  ];

  return (
    <section className="bg-slate-50/70 dark:bg-[#0f172a]/30 py-12 md:py-16 border-y border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          {statData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card 
                  className="flex flex-col items-start p-6 md:p-8 bg-white dark:bg-slate-800/60 shadow-sm border-slate-200/40 dark:border-slate-700/40"
                  hover={true}
                >
                  {/* Icon container */}
                  <div className={`p-3 rounded-xl ${stat.color} mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Values */}
                  <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight mb-2">
                    {stat.value}
                  </h3>
                  
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1 leading-snug">
                    {stat.label}
                  </span>
                  
                  <p className="text-xs text-slate-400 leading-normal">
                    {stat.sub}
                  </p>
                </Card>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
