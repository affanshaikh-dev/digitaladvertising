import React from 'react';

interface SectionHeaderProps {
  label?: string;
  title: React.ReactNode;
  description?: string;
  dark?: boolean;
  centered?: boolean;
}

export const SectionHeader = ({
  label,
  title,
  description,
  dark = false,
  centered = false,
}: SectionHeaderProps) => {
  return (
    <div className={`flex flex-col ${centered ? 'items-center text-center mx-auto' : 'items-start'} max-w-3xl mb-12 lg:mb-16`}>
      {label && (
        <span className={`text-sm font-bold uppercase tracking-wider mb-4 ${dark ? 'text-[var(--color-brand-blue)]' : 'text-[var(--color-brand-blue)]'}`}>
          {label}
        </span>
      )}
      <h2 className={`text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.1] mb-6 ${centered ? 'text-center' : ''} ${dark ? 'text-white' : 'text-[var(--color-brand-navy)]'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg md:text-xl ${dark ? 'text-gray-400' : 'text-gray-600'} ${centered ? 'max-w-2xl' : 'max-w-xl'}`}>
          {description}
        </p>
      )}
    </div>
  );
};
