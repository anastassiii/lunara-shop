import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import FadeIn from '@/components/shared/FadeIn';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 lg:py-32 border-t border-border">
      <div className="max-w-xl mx-auto px-6 text-center">
        <FadeIn>
          <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-4">
            Newsletter
          </span>
          <h2 className="font-display text-3xl md:text-4xl tracking-wide mb-3">
            Join Our World
          </h2>
          <p className="text-muted-foreground text-sm mb-10">
            Get 10% off your first order and be the first to know about new collections.
          </p>
          {submitted ? (
            <p className="text-accent text-sm">Thank you for subscribing ✓</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent border border-border border-r-0 px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                required
              />
              <button
                type="submit"
                className="bg-foreground text-background px-6 border border-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}