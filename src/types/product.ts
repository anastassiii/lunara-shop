export type Product = {
  id?: string;

  name: string;
  sku?: string;

  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets';

  price: number;

  material?: 'gold' | 'silver' | 'rose_gold' | 'platinum';

  description?: string;

  image?: string;
  image_hover?: string;

  images?: string[];

  rating?: number;

  is_new?: boolean;

  sizes?: string[];
};