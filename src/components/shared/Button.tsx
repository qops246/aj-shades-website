import React from 'react';
import { cn } from '@/lib/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // Base button styles
    const baseStyles =
      'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-sans';

    // Variant styles
    const variantStyles = {
      primary:
        'bg-red-600 text-white hover:bg-red-700 hover:shadow-elevation-lg hover:translate-y-[-2px] focus-visible:outline-red-600',
      secondary:
        'bg-navy-700 text-white hover:bg-navy-800 hover:shadow-elevation-lg hover:translate-y-[-2px] focus-visible:outline-navy-700',
      outline:
        'border-2 border-navy-700 text-navy-700 hover:bg-navy-50 hover:shadow-elevation-md focus-visible:outline-navy-700',
      ghost:
        'text-navy-700 hover:bg-navy-100 focus-visible:outline-navy-700',
    };

    // Size styles
    const sizeStyles = {
      sm: 'px-4 py-2 text-sm gap-2',
      md: 'px-6 py-3 text-base gap-2.5',
      lg: 'px-8 py-4 text-lg gap-3',
    };

    const buttonClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
