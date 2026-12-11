export type Genre =
  | 'Классика'
  | 'Фантастика'
  | 'Фэнтези'
  | 'Детектив'
  | 'Научпоп'
  | 'Психология';

export const GENRES: readonly Genre[] = [
  'Классика',
  'Фантастика',
  'Фэнтези',
  'Детектив',
  'Научпоп',
  'Психология',
];

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  oldPrice: number | null;
  genres: Genre[];
  rating: number;
  inStock: boolean;
  pages: number;
  year: number;
  cover: string;
};

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;

export type CartLine = { productId: string; quantity: number };

export type PersistedCart = CartLine[];

export type SortKey =
  | 'title'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'year-desc'
  | 'year-asc';

export const SORT_KEYS: readonly SortKey[] = [
  'title',
  'price-asc',
  'price-desc',
  'rating',
  'year-desc',
  'year-asc',
];

export const DEFAULT_SORT: SortKey = 'title';

export type CatalogQuery = {
  search: string;
  genres: Genre[];
  minPrice: number | null;
  maxPrice: number | null;
  inStockOnly: boolean;
  sort: SortKey;
};

export type DeliveryMethod = 'pickup' | 'delivery';

export type Customer = {
  name: string;
  email: string;
  phone: string;
  comment: string;
  receiving:
    | { method: 'pickup' }
    | { method: 'delivery'; city: string; address: string };
};

export type OrderItem = {
  productId: string;
  title: string;
  author: string;
  unitPrice: number;
  oldUnitPrice: number | null;
  quantity: number;
};

export type OrderTotals = {
  count: number;
  subtotal: number;
  discount: number;
  total: number;
};

export type Order = {
  id: string;
  number: number;
  createdAt: string;
  items: OrderItem[];
  customer: Customer;
  totals: OrderTotals;
};
