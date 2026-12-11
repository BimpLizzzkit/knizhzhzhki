import {
  DEFAULT_SORT,
  GENRES,
  SORT_KEYS,
  type CatalogQuery,
  type SortKey,
} from './types';

export const EMPTY_QUERY: CatalogQuery = {
  search: '',
  genres: [],
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
  sort: DEFAULT_SORT,
};

function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}

function parsePrice(value: string | null): number | null {
  if (value === null || !/^\d{1,9}$/.test(value)) return null;
  return Number(value);
}

export function parseCatalogQuery(params: URLSearchParams): CatalogQuery {
  const genres = GENRES.filter((genre) => params.getAll('genre').includes(genre));
  const sort = params.get('sort');
  return {
    search: params.get('q') ?? '',
    genres,
    minPrice: parsePrice(params.get('min')),
    maxPrice: parsePrice(params.get('max')),
    inStockOnly: params.get('stock') === '1',
    sort: sort !== null && isSortKey(sort) ? sort : DEFAULT_SORT,
  };
}

export function toSearchParams(query: CatalogQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search !== '') params.set('q', query.search);
  query.genres.forEach((genre) => params.append('genre', genre));
  if (query.minPrice !== null) params.set('min', String(query.minPrice));
  if (query.maxPrice !== null) params.set('max', String(query.maxPrice));
  if (query.inStockOnly) params.set('stock', '1');
  if (query.sort !== DEFAULT_SORT) params.set('sort', query.sort);
  return params;
}

export function hasActiveFilters(query: CatalogQuery): boolean {
  return (
    query.search.trim() !== '' ||
    query.genres.length > 0 ||
    query.minPrice !== null ||
    query.maxPrice !== null ||
    query.inStockOnly
  );
}
