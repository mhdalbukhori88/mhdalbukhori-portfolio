import React from 'react';
import { motion } from 'framer-motion';
import { featuredProjects, secondaryProjects } from '../../data/projects';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-slate-50/40 dark:bg-slate-900/30 border-y border-slate-200/40 dark:border-slate-800/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* 1. Large Featured Projects (Alternating Layout) */}
        <div className="space-y-16 md:space-y-24 mb-24">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center`}
              >
                
                {/* Project Image block (order dynamically swapped based on index) */}
                <div className={`lg:col-span-6 w-full ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Card hover={false} className="border-slate-200/50 dark:border-slate-800/50 shadow-md">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-[250px] sm:h-[350px] object-cover hover:scale-101 transition-transform duration-500"
                    />
                  </Card>
                </div>

                {/* Project Text details */}
                <div className={`lg:col-span-6 flex flex-col items-start text-left ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <span className="text-xs font-bold text-accent tracking-wider uppercase mb-2">
                    Featured Project
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="accent">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Button links */}
                  <div className="flex gap-4 w-full sm:w-auto">
                    <Button
                      href={project.demo}
                      variant="primary"
                      size="sm"
                      icon={ExternalLink}
                      iconPosition="right"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </Button>
                    <Button
                      href={project.github}
                      variant="outline"
                      size="sm"
                      icon={Github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source Code
                    </Button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* 2. Smaller Secondary Projects (3 Column Grid) */}
        <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-16">
          <div className="flex flex-col mb-12 items-start text-left">
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Other Noteworthy Projects
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              A curated catalog of utilities, mobile prototypes, and client systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {secondaryProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card 
                  className="p-6 h-full flex flex-col items-start bg-white dark:bg-slate-800/50 border-slate-200/40 dark:border-slate-700/40"
                  hover={true}
                >
                  <div className="flex items-center justify-between w-full mb-4">
                    <div className="text-slate-400">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                    <div className="flex gap-2">
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-accent dark:hover:text-white transition-colors"
                        aria-label="Source code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <h4 className="text-base font-bold font-heading text-slate-900 dark:text-white tracking-tight mb-2 text-left">
                    {project.title}
                  </h4>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed text-left">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="default" className="text-[9px] py-0.5 px-2 font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* GitHub CTA Button */}
          <div className="flex justify-center">
            <Button
              href="https://github.com/mhdalbukhori88"
              variant="outline"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              target="_blank"
              rel="noreferrer"
            >
              View All on GitHub
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
