import React from 'react';

export default function Button({
  children,
  variant = 'primary', // 'primary', 'outline', 'ghost'
  size = 'md',         // 'sm', 'md', 'lg'
  href,
  onClick,
  type = 'button',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  download,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl gap-2 transition-all duration-300 active:scale-98 focus:outline-none';

  const variants = {
    primary: 'bg-accent hover:bg-accent-hover text-white shadow-sm hover:shadow-md hover:-translate-y-0.5',
    outline: 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600',
    ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const renderContent = () => (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        className={combinedClasses} 
        download={download}
        {...props}
      >
        {renderContent()}
      </a>
    );
  }

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={combinedClasses} 
      {...props}
    >
      {renderContent()}
    </button>
  );
}
