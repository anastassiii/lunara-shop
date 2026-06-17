import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const slides = [
  {
    image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/c1d562a76_generated_da62a3ff.png',
    label: 'New Collection',
    title: 'Timeless\nJewelry',
    subtitle: 'Discover our collection of minimal pieces crafted to shine for every moment.',
    cta: 'Shop Collection',
    href: '/shop',
  },
  {
    image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/e2fedb6a0_generated_5efe1d31.png',
    label: 'Rings',
    title: 'Perfect\nRings',
    subtitle: 'From minimal bands to statement pieces — find the ring that tells your story.',
    cta: 'Shop Rings',
    href: '/shop?category=rings',
  },
  {
    image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/854370933_generated_436b9636.png',
    label: 'Necklaces',
    title: 'Delicate\nNecklaces',
    subtitle: 'Elegant necklaces crafted to complement every look, every day.',
    cta: 'Shop Necklaces',
    href: '/shop?category=necklaces',
  },
  {
    image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/3718012f9_generated_fe15455b.png',
    label: 'Earrings',
    title: 'Statement\nEarrings',
    subtitle: 'From subtle studs to elegant drops — jewelry that frames your face.',
    cta: 'Shop Earrings',
    href: '/shop?category=earrings',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % slides.length);
  };

  const slide = slides[current];

  return (
    <section className="relative h-[70vh] sm:h-screen overflow-hidden bg-muted">
      {/* Images */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.8, ease }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Text content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full pt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current + '-text'}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease }}
              className="max-w-xl"
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-white/70 block mb-4">
                {slide.label}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-wide mb-5 text-white whitespace-pre-line">
                {slide.title}
              </h1>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-sm mb-8">
                {slide.subtitle}
              </p>
              <Link
                to={slide.href}
                className="inline-block border border-white/80 text-white px-8 sm:px-10 py-3.5 sm:py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-foreground transition-all duration-500"
              >
                {slide.cta}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 p-2 text-white/60 hover:text-white transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 p-2 text-white/60 hover:text-white transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}