import React from 'react';

const Button = React.forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  className = '', 
  disabled,
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden select-none';
  
  const variants = {
    primary: 'bg-coral-500 text-white hover:bg-coral-600 hover:-translate-y-0.5 hover:shadow-glow-coral focus:ring-coral-500 active:scale-[0.98]',
    secondary: 'bg-ink text-white hover:bg-ink/90 hover:-translate-y-0.5 hover:shadow-glow-ink focus:ring-ink active:scale-[0.98]',
    danger: 'bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5 focus:ring-red-500 active:scale-[0.98]',
    outline: 'border-2 border-ink/20 text-ink bg-white/70 hover:bg-white hover:border-ink/40 hover:-translate-y-0.5 focus:ring-coral-500 active:scale-[0.98]',
    ghost: 'text-slate-700 hover:bg-ink/5 hover:text-ink focus:ring-slate-500 active:scale-[0.98]',
    success: 'bg-mint-500 text-white hover:bg-mint-700 hover:-translate-y-0.5 hover:shadow-glow-mint focus:ring-mint-500 active:scale-[0.98]',
  };

  const sizes = {
    xs: 'px-3 py-1.5 text-xs gap-1',
    sm: 'px-3.5 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2',
    xl: 'px-9 py-4 text-lg gap-2.5',
  };

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4 text-current flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
