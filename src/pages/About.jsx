import React from 'react';
import FadeIn from '@/components/shared/FadeIn';
import { Gem, Leaf, Sparkles } from 'lucide-react';

const ABOUT_IMAGE = 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/095e0e85a_generated_9776bdd3.png';

const values = [
  {
    icon: Gem,
    title: 'Mission',
    text: 'To create jewelry that celebrates the beauty of simplicity. Every piece is designed to become a part of your story.',
  },
  {
    icon: Leaf,
    title: 'Materials',
    text: 'We source only the finest materials — recycled gold, ethically sourced gemstones, and natural pearls from trusted partners.',
  },
  {
    icon: Sparkles,
    title: 'Craftsmanship',
    text: 'Each piece is handcrafted by skilled artisans who bring decades of experience and passion to every detail.',
  },
];

export default function About() {
  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Hero */}
        <FadeIn className="text-center mb-16 lg:mb-24">
          <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-4">
            Our Story
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-6">
            Crafted with Meaning
          </h1>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto text-lg">
            We create jewelry inspired by simplicity and everyday beauty. Every piece tells a story of elegance, intention, and care.
          </p>
        </FadeIn>

        {/* Image */}
        <FadeIn className="mb-20 lg:mb-32">
          <div className="aspect-[21/9] overflow-hidden bg-muted rounded-sm">
            <img
              src={ABOUT_IMAGE}
              alt="Artisan crafting fine jewelry in workshop"
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.15} className="text-center">
              <v.icon className="w-8 h-8 text-accent mx-auto mb-5" strokeWidth={1.5} />
              <h3 className="font-display text-xl tracking-wide mb-3">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {v.text}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}