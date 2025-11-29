'use client';

import { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  className?: string;
}

export function Button({ children, variant = 'primary', onClick, className = '' }: ButtonProps) {
  const baseStyles = 'box-border flex gap-2 items-center justify-center px-4 py-3 relative rounded-xl shrink-0 font-medium text-lg tracking-tight transition-all duration-200 cursor-pointer';

  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-transparent text-black border-2 border-muted-foreground hover:bg-muted-foreground/10',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
    >
      <div className="flex flex-col font-medium justify-center not-italic relative shrink-0 text-lg text-center text-nowrap">
        <p className="leading-[1.45] whitespace-pre">{children}</p>
      </div>
    </button>
  );
}

export default Button;
