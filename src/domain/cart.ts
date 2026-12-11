import { findBook } from './catalog';
import { MAX_QUANTITY, MIN_QUANTITY, type Book, type CartLine } from './types';

export type CartEntry = { book: Book; quantity: number };

export type CartSummary = {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  hasUnavailable: boolean;
};

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(value)));
}

export function quantityInCart(lines: CartLine[], productId: string): number {
  return lines.find((line) => line.productId === productId)?.quantity ?? 0;
}

export function sanitizeCart(lines: CartLine[], books: Book[]): CartLine[] {
  const merged = new Map<string, number>();
  for (const line of lines) {
    if (!findBook(books, line.productId)) continue;
    merged.set(line.productId, (merged.get(line.productId) ?? 0) + line.quantity);
  }
  return [...merged].map(([productId, quantity]) => ({
    productId,
    quantity: clampQuantity(quantity),
  }));
}

export function addToCart(lines: CartLine[], book: Book, quantity: number): CartLine[] {
  if (!book.inStock) return lines;
  const existing = quantityInCart(lines, book.id);
  const next = clampQuantity(existing + clampQuantity(quantity));
  if (existing === 0) return [...lines, { productId: book.id, quantity: next }];
  return lines.map((line) =>
    line.productId === book.id ? { ...line, quantity: next } : line,
  );
}

export function setLineQuantity(
  lines: CartLine[],
  books: Book[],
  productId: string,
  quantity: number,
): CartLine[] {
  const book = findBook(books, productId);
  const current = quantityInCart(lines, productId);
  if (!book || current === 0) return lines;
  const next = clampQuantity(quantity);
  if (!book.inStock && next > current) return lines;
  return lines.map((line) =>
    line.productId === productId ? { ...line, quantity: next } : line,
  );
}

export function removeLine(lines: CartLine[], productId: string): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

export function summarizeCart(lines: CartLine[], books: Book[]): CartSummary {
  const entries: CartEntry[] = [];
  for (const line of lines) {
    const book = findBook(books, line.productId);
    if (book) entries.push({ book, quantity: line.quantity });
  }
  return summarizeEntries(entries);
}

export function summarizeEntries(entries: CartEntry[]): CartSummary {
  let count = 0;
  let subtotal = 0;
  let total = 0;
  for (const { book, quantity } of entries) {
    const regular = book.oldPrice !== null && book.oldPrice > book.price ? book.oldPrice : book.price;
    count += quantity;
    subtotal += regular * quantity;
    total += book.price * quantity;
  }
  return {
    entries,
    count,
    subtotal,
    discount: subtotal - total,
    total,
    hasUnavailable: entries.some(({ book }) => !book.inStock),
  };
}
