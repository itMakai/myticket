import React from 'react';

const Spinner = ({ size = 'md', fullPage = false, label = 'Loading...' }) => {
  const sizes = {
    sm: 'h-5 w-5 border-2',
    md: 'h-9 w-9 border-[3px]',
    lg: 'h-14 w-14 border-4'
  };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} border-coral-200 border-t-coral-500 rounded-full animate-spin`} />
      {fullPage && (
        <p className="text-sm text-slate-400 font-medium animate-pulse">{label}</p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-cream/85 backdrop-blur-sm z-50">
        {spinner}
      </div>
    );
  }

  return (
    <div className={`${sizes[size]} border-coral-200 border-t-coral-500 rounded-full animate-spin`} />
  );
};

export default Spinner;
