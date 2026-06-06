import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';
import type { Product } from '../types/product';

const selectItems = (s: RootState) => s.products.items;
const selectFilters = (s: RootState) => s.products.filters;
const selectSortField = (s: RootState) => s.products.sortField;
const selectSortDir = (s: RootState) => s.products.sortDirection;

export const selectFiltered = createSelector(
  [selectItems, selectFilters, selectSortField, selectSortDir],
  (items, f, sf, sd) => {
    let r = [...items];
    if (f.search) {
      const q = f.search.toLowerCase();
      r = r.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (f.category) r = r.filter((p) => p.category === f.category);
    if (f.minPrice !== '') r = r.filter((p) => p.price >= Number(f.minPrice));
    if (f.maxPrice !== '') r = r.filter((p) => p.price <= Number(f.maxPrice));
    if (f.minRating !== '') r = r.filter((p) => p.rating.rate >= Number(f.minRating));
    r.sort((a, b) => {
      const av = sf === 'rating' ? a.rating.rate : (a[sf as keyof Product] as string | number);
      const bv = sf === 'rating' ? b.rating.rate : (b[sf as keyof Product] as string | number);
      if (typeof av === 'string') return sd === 'asc' ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
      return sd === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return r;
  }
);

export const selectPage = createSelector(
  [selectFiltered, (s: RootState) => s.products.currentPage, (s: RootState) => s.products.pageSize],
  (filtered, page, size) => ({
    products: filtered.slice((page - 1) * size, page * size),
    total: filtered.length,
    totalPages: Math.ceil(filtered.length / size),
  })
);

export const selectStats = createSelector([selectItems], (items) => ({
  total: items.length,
  revenue: items.reduce((s, p) => s + p.price, 0),
  avgRating: items.length ? items.reduce((s, p) => s + p.rating.rate, 0) / items.length : 0,
  categories: new Set(items.map((p) => p.category)).size,
}));
