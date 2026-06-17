import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '@/context/WishlistContext';
import QuickViewModal from './QuickViewModal';

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [quickView, setQuickView] = useState(false);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          to={`/product/${product.id}`}
          className="group block"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-muted rounded-sm mb-4">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'scale-105' : 'scale-100'
              }`}
            />
            {product.image_hover && (
              <img
                src={product.image_hover}
                alt={`${product.name} alternate view`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  hovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* New badge */}
            {product.is_new && (
              <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.2em] bg-background/90 backdrop-blur-sm px-2.5 py-1">
                New
              </span>
            )}

            {/* Wishlist */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
                hovered || wishlisted ? 'opacity-100' : 'opacity-0'
              } hover:scale-110`}
              aria-label="Add to wishlist"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  wishlisted ? 'fill-accent text-accent' : 'text-foreground/70'
                }`}
              />
            </button>

            {/* Quick view button */}
            <div
              className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQuickView(true);
                }}
                className="w-full bg-background/90 backdrop-blur-sm py-2.5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] hover:bg-foreground hover:text-background transition-all duration-300"
              >
                <Search className="w-3 h-3" />
                Quick View
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
            <p className="text-sm text-muted-foreground">${product.price}</p>
          </div>
        </Link>
      </motion.div>

      {quickView && (
        <QuickViewModal product={product} onClose={() => setQuickView(false)} />
      )}
    </>
  );
}