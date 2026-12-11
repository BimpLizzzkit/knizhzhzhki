import { sanitizeCart } from '../domain/cart';
import type { Book, CartLine } from '../domain/types';
import { parsePersistedCart } from './guards';
import { readJson, writeJson } from './jsonStorage';
import { STORAGE_KEYS } from './keys';

export function loadCart(books: Book[]): CartLine[] {
  return sanitizeCart(parsePersistedCart(readJson(STORAGE_KEYS.cart)), books);
}

export function saveCart(lines: CartLine[]): boolean {
  const persisted: CartLine[] = lines.map(({ productId, quantity }) => ({
    productId,
    quantity,
  }));
  return writeJson(STORAGE_KEYS.cart, persisted);
}
