import React from 'react';
import { useQuery } from '@tanstack/react-query';
import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import AboutPreview from '@/components/home/AboutPreview';
import ReviewsSection from '@/components/home/ReviewsSection';
import NewsletterSection from '@/components/home/NewsletterSection';
import { productsApi } from '@/api/products';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/c1d562a76_generated_da62a3ff.png';
const ABOUT_IMAGE = 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/095e0e85a_generated_9776bdd3.png';

const categories = [
  { name: 'Rings', slug: 'rings', image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/e2fedb6a0_generated_5efe1d31.png' },
  { name: 'Necklaces', slug: 'necklaces', image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/854370933_generated_436b9636.png' },
  { name: 'Earrings', slug: 'earrings', image: 'https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/3718012f9_generated_fe15455b.png' },
];

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ['products-featured'],
    queryFn: async () => {
      const response = await fetch(
        'http://localhost:3000/api/products'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const json = await response.json();

      return json.data.slice(0, 4); // 👈 ВАЖНО
    },
  });


  return (
    <>
      <HeroSection />
      <CategoriesSection categories={categories} />
      <FeaturedProducts products={products} />
      <AboutPreview aboutImage={ABOUT_IMAGE} />
      <ReviewsSection />
      <NewsletterSection />
    </>
  );
}