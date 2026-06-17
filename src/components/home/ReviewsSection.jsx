import React from 'react';
import { Star } from 'lucide-react';
import FadeIn from '@/components/shared/FadeIn';
import SectionHeading from '@/components/shared/SectionHeading';

const reviews = [
  { name: 'Emma', text: 'Beautiful quality and fast delivery. The ring is even more stunning in person.' },
  { name: 'Sarah', text: 'I bought the pearl necklace as a gift. My mother was absolutely delighted.' },
  { name: 'Olivia', text: 'Minimal, elegant, and timeless. Exactly what I was looking for.' },
];

export default function ReviewsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading subtitle="Testimonials" title="What Our Clients Say" className="mb-14 lg:mb-20" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {reviews.map((review, i) => (
            <FadeIn key={review.name} delay={i * 0.15}>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed italic mb-6">
                  "{review.text}"
                </p>
                <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                  {review.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}