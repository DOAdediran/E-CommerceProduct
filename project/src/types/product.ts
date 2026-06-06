export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export type SortField = 'title' | 'price' | 'category' | 'rating';
export type SortDirection = 'asc' | 'desc';

export interface ProductFilters {
  search: string;
  category: string;
  minPrice: number | '';
  maxPrice: number | '';
  minRating: number | '';
}

export interface ProductFormData {
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
}
