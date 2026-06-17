import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/components/shared/ProductCard';
import ShopFilters from '@/components/shop/ShopFilters';
import FadeIn from '@/components/shared/FadeIn';
import { productsApi } from '@/api/products';

export default function Shop() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || '';

  const [filters, setFilters] = useState({
    category: initialCategory,
    maxPrice: 500,
    material: [],
    sort: 'newest',
  });

  // ---------------- FETCH PRODUCTS ----------------
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/api/products");

      if (!response.ok) throw new Error("Failed");

      return response.json();
    }
  });

const products = Array.isArray(data?.data) ? data.data : [];

  // ---------------- FILTERING ----------------
  const filtered = useMemo(() => {
  let result = [...(products || [])];;

  if (filters.category) {
    result = result.filter(p => p.category === filters.category);
  }

  if (filters.maxPrice < 500) {
    result = result.filter(p => p.price <= filters.maxPrice);
  }

  if (filters.material?.length > 0) {
    result = result.filter(p => filters.material.includes(p.material));
  }

  return result;
}, [products, filters]);

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <FadeIn>
          <div className="text-center mb-14 lg:mb-20">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-3">
              {filters.category
                ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
                : 'All Jewelry'}
            </h1>

            <p className="text-muted-foreground text-sm">
              {filtered.length}{' '}
              {filtered.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col lg:flex-row gap-0 lg:gap-16">

          <ShopFilters
            filters={filters}
            setFilters={setFilters}
          />

          {/* Products */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <div className="aspect-[4/5] bg-muted animate-pulse rounded-sm" />
                    <div className="h-3 bg-muted animate-pulse rounded w-2/3" />
                    <div className="h-3 bg-muted animate-pulse rounded w-1/4" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">
                  No products found matching your criteria.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
                {filtered.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );

  
}

