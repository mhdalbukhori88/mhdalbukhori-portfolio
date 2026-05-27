import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Globe, Smartphone, Palette, Megaphone, Brain, Terminal, ArrowRight } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      name: "Web Development",
      desc: "Custom, ultra-fast, and responsive web applications and dashboards tailored to business needs.",
      icon: Globe,
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30"
    },
    {
      name: "Android App Development",
      desc: "High-performance native and cross-platform mobile applications that provide intuitive user experiences.",
      icon: Smartphone,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30"
    },
    {
      name: "UI/UX & Graphic Design",
      desc: "Premium, modern wireframes and graphical assets designed via Figma, Photoshop, and Illustrator.",
      icon: Palette,
      color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/30"
    },
    {
      name: "Digital Marketing",
      desc: "Strategic conversion optimization, SEO integration, Google Ads, and Meta Ads setups for UMKM growth.",
      icon: Megaphone,
      color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30"
    },
    {
      name: "AI Integration",
      desc: "Automated custom pipelines, data scripts, prompt engineering, and LLM integrations via OpenAI/ChatGPT APIs.",
      icon: Brain,
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30"
    },
    {
      name: "IT Consultation",
      desc: "Expert advisory on IT infrastructure, Docker virtualization, server setup, and technical architecture.",
      icon: Terminal,
      color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50/40 dark:bg-slate-900/30 border-y border-slate-200/40 dark:border-slate-800/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Catalogs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Professional Services
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card 
                  className="p-6 md:p-8 bg-white dark:bg-slate-800/50 border-slate-200/40 dark:border-slate-700/40 flex flex-col items-start h-full"
                  hover={true}
                >
                  {/* Icon */}
                  <div className={`p-3 rounded-xl ${service.color} mb-6`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white tracking-tight mb-3 text-left">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed text-left">
                    {service.desc}
                  </p>

                  {/* Contact CTA */}
                  <a 
                    href="#contact" 
                    className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:text-accent-hover transition-colors"
                  >
                    Contact for Pricing <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
