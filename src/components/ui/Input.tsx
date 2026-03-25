'use client';

import { clsx } from 'clsx';
import { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'default' | 'neon';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, variant = 'default', ...props }, ref) => {
    const inputClasses = clsx(
      'w-full px-4 py-3 bg-transparent border-2',
      'font-mono text-white placeholder-gray-400',
      'transition-all-custom focus:outline-none',
      'focus:border-neon-blue focus:shadow-neon-blue',
      'hover:border-white/50',
      
      // Variants
      {
        'border-white/30': variant === 'default',
        'border-neon-blue/50': variant === 'neon',
      },
      
      className
    );

    return (
      <div className="relative">
        {label && (
          <label className="block text-sm font-mono text-gray-400 mb-2">
            {label}
          </label>
        )}
        
        <input
          ref={ref}
          className={inputClasses}
          {...props}
        />
        
        {/* Floating label effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-md opacity-0 hover:opacity-20 transition-opacity pointer-events-none" />
        
        {/* Error message */}
        {error && (
          <p className="mt-2 text-sm text-red-400 font-mono">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;