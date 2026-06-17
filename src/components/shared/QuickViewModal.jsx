import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, Minus, Plus, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function QuickViewModal({ product, onClose }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const images = product.images?.length > 0
    ? product.images
    : [product.image, product.image_hover].filter(Boolean);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="bg-background w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm relative"
          onClick={e => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 hover:text-accent transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {/* Images */}
            <div className="bg-muted">
              <div className="aspect-square overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 p-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-14 h-14 rounded-sm overflow-hidden border-2 transition-colors flex-shrink-0 ${
                        selectedImage === i ? 'border-foreground' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6 sm:p-8 flex flex-col">
              {product.is_new && (
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent mb-2 block">New Arrival</span>
              )}
              <h2 className="font-display text-2xl tracking-wide mb-2">{product.name}</h2>

              {product.rating && (
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < product.rating ? 'fill-accent text-accent' : 'text-border'}`} />
                  ))}
                </div>
              )}

              <p className="font-display text-xl mb-4">${product.price}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {product.description || 'Elegant piece crafted with precision from the finest materials.'}
              </p>

              {product.material && (
                <div className="mb-4">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-1">Material</span>
                  <span className="text-sm capitalize">{product.material.replace('_', ' ')}</span>
                </div>
              )}

              {product.sizes?.length > 0 && (
                <div className="mb-5">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">Size</span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 border text-sm transition-all ${
                          selectedSize === size
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border hover:border-foreground/40'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">Quantity</span>
                <div className="inline-flex items-center border border-border">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2.5 hover:text-accent transition-colors">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2.5 hover:text-accent transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex gap-2 mt-auto">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-foreground text-background py-3.5 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 border transition-colors ${
                    isWishlisted(product.id) ? 'border-accent text-accent' : 'border-border hover:border-foreground/40'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted(product.id) ? 'fill-accent' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="mt-4 text-center text-[11px] uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground border-b border-transparent hover:border-foreground/30 transition-all pb-0.5 self-center"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}