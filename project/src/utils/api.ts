import { Product, ProductFormData } from '../types/product';

const BASE = 'https://fakestoreapi.com';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, init);
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text().catch(() => 'error')}`);
  return res.json();
}

export const api = {
  getProducts: () => request<Product[]>('/products'),
  getCategories: () => request<string[]>('/products/categories'),
  createProduct: (d: ProductFormData) =>
    request<Product>('/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, price: parseFloat(d.price) }),
    }),
  updateProduct: (id: number, d: ProductFormData) =>
    request<Product>(`/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, price: parseFloat(d.price) }),
    }),
  deleteProduct: (id: number) => request<Product>(`/products/${id}`, { method: 'DELETE' }),
};
