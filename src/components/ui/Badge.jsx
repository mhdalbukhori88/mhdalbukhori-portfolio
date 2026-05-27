import React from 'react';

export default function Badge({ 
  children, 
  variant = 'default', // 'default', 'success', 'accent', 'outline', 'pulse-success'
  className = '' 
}) {
  const baseStyles = 'inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full gap-1.5 transition-all duration-300';
  
  const variants = {
    default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700/50',
    accent: 'bg-accent/10 text-accent dark:bg-accent/20 dark:text-blue-400 border border-accent/20 dark:border-blue-500/20',
    success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200/30 dark:border-emerald-500/10',
    outline: 'bg-transparent text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700',
    'pulse-success': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200/30 dark:border-emerald-500/10 badge-pulse'
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
}
