import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Star, Heart, Minus, Plus, ChevronLeft, ZoomIn } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import FadeIn from '@/components/shared/FadeIn';
import ProductCard from '@/components/shared/ProductCard';
import ImageLightbox from '@/components/shared/ImageLightbox';
import RingSizeGuide from '@/components/shared/RingSizeGuide';
import { productsApi } from '@/api/products';

export default function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // ---------------- PRODUCT ----------------
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
  });

  // ---------------- RELATED PRODUCTS ----------------
  const { data: relatedProducts = [] } = useQuery({
    queryKey: ['related-products', product?.category],
    queryFn: async () => {
      const res = await fetch(
        `/api/products?category=${product.category}&limit=4`
      );
      if (!res.ok) throw new Error('Failed to fetch related products');
      return res.json();
    },
    enabled: !!product?.category,
  });

  if (isLoading) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="aspect-square bg-muted animate-pulse rounded-sm" />
          <div className="space-y-4">
            <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
            <div className="h-4 bg-muted animate-pulse rounded w-1/4" />
            <div className="h-20 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="text-sm underline mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [product.image, product.imageHover].filter(Boolean);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize);
    setQuantity(1);
  };

  const related = relatedProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ChevronLeft className="w-3 h-3" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

          {/* Gallery */}
          <FadeIn direction="right">
            <div className="space-y-4">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="aspect-square bg-muted rounded-sm overflow-hidden relative group cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              >
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10">
                  <div className="bg-background/80 backdrop-blur-sm rounded-full p-3">
                    <ZoomIn className="w-5 h-5 text-foreground" />
                  </div>
                </div>
              </motion.div>

              {images.length > 1 && (
                <div className="flex gap-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-colors ${
                        selectedImage === i
                          ? 'border-foreground'
                          : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </FadeIn>

          {/* Lightbox */}
          {lightboxOpen && (
            <ImageLightbox
              images={images}
              currentIndex={selectedImage}
              onClose={() => setLightboxOpen(false)}
              onChange={setSelectedImage}
            />
          )}

          {/* Details */}
          <FadeIn delay={0.15}>
            <div className="lg:sticky lg:top-32">

              {product.is_new && (
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent mb-3 block">
                  New Arrival
                </span>
              )}

              <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-3">
                {product.name}
              </h1>

              {product.sku && (
                <p className="text-[11px] text-muted-foreground uppercase mb-3">
                  SKU: {product.sku}
                </p>
              )}

              {product.rating && (
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < product.rating
                          ? 'fill-accent text-accent'
                          : 'text-border'
                      }`}
                    />
                  ))}
                </div>
              )}

              <p className="font-display text-2xl mb-6">
                ${product.price}
              </p>

              <p className="text-muted-foreground mb-8">
                {product.description}
              </p>

              {product.category === 'rings' && <RingSizeGuide />}

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mb-8">
                  <span className="text-[11px] uppercase text-muted-foreground block mb-3">
                    Size
                  </span>

                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border text-sm ${
                          selectedSize === size
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <span className="text-[11px] uppercase text-muted-foreground block mb-3">
                  Quantity
                </span>

                <div className="inline-flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span className="w-12 text-center">{quantity}</span>

                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-foreground text-background py-4 text-[11px] uppercase tracking-[0.2em]"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="p-4 border"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted(product.id) ? 'fill-accent' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20 lg:mt-32">
            <h2 className="text-2xl text-center mb-12">
              You May Also Like
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}