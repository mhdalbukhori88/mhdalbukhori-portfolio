import React from 'react';

export default function Card({
  children,
  className = '',
  hover = true,
  variant = 'default', // 'default', 'flat'
  ...props
}) {
  const baseStyles = 'rounded-2xl transition-all duration-300 border overflow-hidden';
  
  const variants = {
    default: 'bg-white dark:bg-slate-800/80 border-slate-200/60 dark:border-slate-700/50 shadow-sm dark:shadow-none',
    flat: 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800',
  };

  const hoverStyles = hover 
    ? 'hover:-translate-y-1 hover:shadow-md dark:hover:border-slate-600/50' 
    : '';

  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
