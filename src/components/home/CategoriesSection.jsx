import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FadeIn from '@/components/shared/FadeIn';
import SectionHeading from '@/components/shared/SectionHeading';

export default function CategoriesSection({ categories }) {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading subtitle="Categories" title="Explore Our Collection" className="mb-14 lg:mb-20" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <FadeIn key={cat.slug} delay={i * 0.15}>
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden bg-muted rounded-sm"
              >
                <img
                  src={cat.image}
                  alt={`${cat.name} collection`}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="font-display text-2xl lg:text-3xl text-white tracking-wide mb-2">
                    {cat.name}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/80 group-hover:text-white transition-colors">
                    Explore
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}