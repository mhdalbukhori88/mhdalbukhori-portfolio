import React from 'react';
import Badge from './Badge';

export default function Timeline({ children, className = '' }) {
  return (
    <div className={`relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-6 pl-6 md:pl-8 space-y-12 py-2 ${className}`}>
      {children}
    </div>
  );
}

export function TimelineItem({
  title,
  company,
  duration,
  type,
  bullets = [],
  tags = []
}) {
  return (
    <div className="relative">
      {/* Node bullet */}
      <span className="absolute -left-[33px] md:-left-[41px] top-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-white dark:bg-[#0f172a] border-2 border-accent transition-all duration-300">
        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
      </span>

      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-heading">
            {title}
          </h3>
          <p className="text-sm font-semibold text-accent">
            {company}
          </p>
        </div>
        <div className="flex flex-col md:items-end text-xs text-slate-500">
          <span className="font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
            {duration}
          </span>
          <span className="mt-1 md:mt-0 text-slate-400">
            {type}
          </span>
        </div>
      </div>

      {bullets.length > 0 && (
        <ul className="list-disc list-outside pl-4 space-y-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="leading-relaxed">
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="default" className="text-[10px] py-0.5 px-2">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
