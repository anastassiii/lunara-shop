import type { Product } from '@/types/product';

const API_URL = 'http://localhost:3000/api'; // потом заменишь на backend

export const productsApi = {
  async getAll(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async getById(id: string): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },
};