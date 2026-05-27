import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  // // TODO: Replace with real client testimonials
  const testimonialList = [
    {
      quote: "Mhd Al Bukhori is a remarkable asset. He took full control of our internal operations toolings and Docker setups, delivering critical feature updates to the Rana Platform ahead of schedule.",
      name: "Budi Santoso",
      role: "CTO, Rana Platform",
      rating: 5
    },
    {
      quote: "Working with Al Bukhori on our UMKM platform was a breeze. He structured our entire landing page, SEO strategy, and Meta Ads. Our customer inquiries surged by 40% in just two months!",
      name: "Sarah Wijaya",
      role: "Owner, Nusantara Retail",
      rating: 5
    },
    {
      quote: "Excellent communication, clean REST API integrations, and robust execution. He handled our backend database pipeline flawlessly and was extremely receptive to layout feedback.",
      name: "Johnathan Davis",
      role: "Founder, Davis Tech Ventures (US)",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Endorsements
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Client Testimonials
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonialList.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card 
                className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/40 dark:border-slate-700/40 flex flex-col items-start h-full relative"
                hover={true}
              >
                {/* Quote Icon Background */}
                <div className="absolute top-6 right-6 text-slate-200 dark:text-slate-700/30">
                  <Quote className="w-8 h-8 rotate-180" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed italic text-left">
                  "{t.quote}"
                </p>

                {/* Author Info */}
                <div className="mt-auto flex flex-col items-start text-left">
                  <span className="text-sm font-bold text-slate-900 dark:text-white font-heading">
                    {t.name}
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                    {t.role}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-xs text-slate-400 italic text-center w-full">
          // TODO: Replace with real client testimonials.
        </div>

      </div>
    </section>
  );
}
