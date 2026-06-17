import React from 'react';
import FadeIn from './FadeIn';

export default function SectionHeading({ subtitle, title, className = '' }) {
  return (
    <FadeIn className={`text-center ${className}`}>
      {subtitle && (
        <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide">
        {title}
      </h2>
    </FadeIn>
  );
}