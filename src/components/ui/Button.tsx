'use client';

import { clsx } from 'clsx';
import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'neon';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md',
    fullWidth = false,
    children, 
    ...props 
  }, ref) => {
    const buttonClasses = clsx(
      'relative overflow-hidden transition-all-custom',
      'border-2 font-mono font-semibold',
      'hover:scale-105 hover:shadow-neon-blue',
      'active:scale-95',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neon-blue',
      
      // Variants
      {
        'bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-400 text-white':
          variant === 'primary',
        'bg-transparent border-white/30 text-white hover:bg-white/10':
          variant === 'secondary',
        'bg-transparent border-transparent text-white hover:bg-white/5':
          variant === 'ghost',
        'bg-transparent border-neon-blue text-neon-blue hover:bg-neon-blue/20':
          variant === 'neon',
      },
      
      // Sizes
      {
        'px-3 py-1.5 text-sm': size === 'sm',
        'px-4 py-2 text-base': size === 'md',
        'px-6 py-3 text-lg': size === 'lg',
      },
      
      // Full width
      {
        'w-full': fullWidth,
      },
      
      // Glass effect for primary
      variant === 'primary' && 'backdrop-blur-sm',
      
      className
    );

    return (
      <button
        ref={ref}
        className={buttonClasses}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        
        {/* Neon glow effect */}
        {variant === 'neon' && (
          <div className="absolute inset-0 bg-neon-blue/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        
        {/* Animated border */}
        <div className="absolute inset-0 border-2 border-transparent rounded-md" />
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;