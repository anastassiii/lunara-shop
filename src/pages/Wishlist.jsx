import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/shared/ProductCard';
import FadeIn from '@/components/shared/FadeIn';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date', 50),
  });

  const wishlisted = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeIn>
          <div className="text-center mb-14">
            <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-3">Favourites</h1>
            <p className="text-muted-foreground text-sm">{wishlisted.length} {wishlisted.length === 1 ? 'piece' : 'pieces'}</p>
          </div>
        </FadeIn>

        {wishlisted.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-10 h-10 text-border mx-auto mb-4" />
            <p className="text-muted-foreground mb-6">You haven't saved any pieces yet.</p>
            <Link
              to="/shop"
              className="inline-block text-[11px] uppercase tracking-[0.2em] border border-foreground px-8 py-3 hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Browse Jewelry
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
            {wishlisted.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}