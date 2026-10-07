import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  'aria-label'?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-body font-500 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1E5FA8] focus-visible:outline-offset-3 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeStyles = {
    sm: 'h-9 px-3.5 text-[13px] rounded-[10px]',
    md: 'h-11 px-5 text-[14.5px] rounded-[12px]',
    lg: 'h-12 px-6 text-[16px] rounded-[12px]',
  }[size];

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#1E5FA8] to-[#2A78BE] text-white shadow-sm hover:shadow-md hover:from-[#17558F] hover:to-[#1E5FA8] active:scale-[0.99]',
    secondary:
      'bg-white text-[#0A1424] border border-[rgba(16,38,72,0.14)] shadow-sm hover:border-[rgba(16,38,72,0.28)] hover:bg-[#F2F5F9] active:scale-[0.99]',
    ghost:
      'bg-transparent text-[#4A5A6E] hover:text-[#0A1424] hover:bg-[rgba(16,38,72,0.05)] active:scale-[0.99]',
  }[variant];

  const combined = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combined} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
