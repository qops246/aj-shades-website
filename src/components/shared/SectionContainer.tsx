import React from 'react';
import { cn } from '@/lib/cn';

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function SectionContainer({
  children,
  className,
  id,
  dark = false,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-padding-lg',
        dark ? 'bg-navy-700 text-white' : 'bg-white',
        className
      )}
    >
      <div className="container-max">{children}</div>
    </section>
  );
}
