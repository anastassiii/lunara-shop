import React from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '@/components/shared/FadeIn';

export default function AboutPreview({ aboutImage }) {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn direction="right">
            <div className="aspect-[4/3] overflow-hidden bg-muted rounded-sm">
              <img
                src={aboutImage}
                alt="Artisan crafting fine jewelry"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-4">
              Our Story
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight mb-6">
              Designed with simplicity, crafted with meaning.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              Every piece tells a story. We create jewelry inspired by simplicity and everyday beauty, using only the finest materials sourced responsibly.
            </p>
            <Link
              to="/about"
              className="inline-block text-[11px] uppercase tracking-[0.2em] border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors duration-300"
            >
              Learn More
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}