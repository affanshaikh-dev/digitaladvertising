import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'white';
  href?: string;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  href,
  withArrow = false,
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-xl px-6 py-[14px]";
  
  const variants = {
    primary: "bg-[var(--color-brand-blue)] text-white hover:bg-[var(--color-brand-navy)]",
    secondary: "bg-transparent border border-[var(--color-brand-navy)] text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-blue)] hover:border-[var(--color-brand-blue)] hover:text-white",
    white: "bg-white text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-blue)] hover:text-white"
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {withArrow && <ArrowRight className="ml-2 w-4 h-4" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {content}
    </button>
  );
};
