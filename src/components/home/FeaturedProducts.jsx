import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/shared/SectionHeading';
import ProductCard from '@/components/shared/ProductCard';

export default function FeaturedProducts({ products }) {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading subtitle="New Arrivals" title="Latest Collection" className="mb-14 lg:mb-20" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {products.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        <div className="text-center mt-14">
          <Link
            to="/shop"
            className="inline-block border border-foreground px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-500"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}