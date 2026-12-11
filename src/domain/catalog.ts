import type { Book, CatalogQuery, SortKey } from './types';

function normalizeText(text: string): string {
  return text.trim().toLowerCase().replace(/ё/g, 'е');
}

export function matchesSearch(book: Book, search: string): boolean {
  const needle = normalizeText(search);
  if (needle === '') return true;
  return (
    normalizeText(book.title).includes(needle) ||
    normalizeText(book.author).includes(needle)
  );
}

export function filterBooks(books: Book[], query: CatalogQuery): Book[] {
  return books.filter((book) => {
    if (!matchesSearch(book, query.search)) return false;
    if (query.genres.length > 0 && !book.genres.some((g) => query.genres.includes(g))) {
      return false;
    }
    if (query.minPrice !== null && book.price < query.minPrice) return false;
    if (query.maxPrice !== null && book.price > query.maxPrice) return false;
    if (query.inStockOnly && !book.inStock) return false;
    return true;
  });
}

function compareTitles(a: Book, b: Book): number {
  return a.title.localeCompare(b.title, 'ru') || a.id.localeCompare(b.id);
}

const comparators: Record<SortKey, (a: Book, b: Book) => number> = {
  title: compareTitles,
  'price-asc': (a, b) => a.price - b.price || compareTitles(a, b),
  'price-desc': (a, b) => b.price - a.price || compareTitles(a, b),
  rating: (a, b) => b.rating - a.rating || compareTitles(a, b),
  'year-desc': (a, b) => b.year - a.year || compareTitles(a, b),
  'year-asc': (a, b) => a.year - b.year || compareTitles(a, b),
};

export function sortBooks(books: Book[], sort: SortKey): Book[] {
  return [...books].sort(comparators[sort]);
}

export function selectBooks(books: Book[], query: CatalogQuery): Book[] {
  return sortBooks(filterBooks(books, query), query.sort);
}

export function findBook(books: Book[], id: string): Book | undefined {
  return books.find((book) => book.id === id);
}
