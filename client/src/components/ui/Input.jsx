import React from 'react';

const Input = React.forwardRef(({
  label,
  error,
  iconLeft,
  iconRight,
  type = 'text',
  className = '',
  ...props
}, ref) => {
  const isTextarea = type === 'textarea';
  const InputElement = isTextarea ? 'textarea' : 'input';

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-semibold text-ink mb-2">{label}</label>}
      <div className="relative">
        {iconLeft && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            {iconLeft}
          </div>
        )}
        <InputElement
          ref={ref}
          type={isTextarea ? undefined : type}
          className={`block w-full rounded-xl border-ink/15 bg-cream/40 shadow-sm focus:border-coral-500 focus:ring-coral-500 sm:text-sm
            ${iconLeft ? 'pl-10' : ''} 
            ${iconRight ? 'pr-10' : ''}
            ${error ? 'border-red-300 text-red-900 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}`}
          {...props}
        />
        {iconRight && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
            {iconRight}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
