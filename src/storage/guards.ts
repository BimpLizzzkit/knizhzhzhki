import {
  GENRES,
  type Book,
  type CartLine,
  type Customer,
  type Genre,
  type Order,
  type OrderItem,
  type OrderTotals,
} from '../domain/types';

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isPositiveInteger(value: unknown): value is number {
  return isFiniteNumber(value) && Number.isInteger(value) && value > 0;
}

function isGenre(value: unknown): value is Genre {
  return GENRES.some((genre) => genre === value);
}

export function isBook(value: unknown): value is Book {
  if (!isRecord(value)) return false;
  const { genres, oldPrice, rating, price } = value;
  return (
    isString(value.id) &&
    value.id !== '' &&
    isString(value.title) &&
    isString(value.author) &&
    isString(value.description) &&
    isPositiveInteger(price) &&
    (oldPrice === null || isPositiveInteger(oldPrice)) &&
    Array.isArray(genres) &&
    genres.length > 0 &&
    genres.every(isGenre) &&
    isFiniteNumber(rating) &&
    rating >= 0 &&
    rating <= 5 &&
    typeof value.inStock === 'boolean' &&
    isPositiveInteger(value.pages) &&
    isPositiveInteger(value.year) &&
    isString(value.cover)
  );
}

export function parseCatalog(raw: unknown): Book[] {
  if (!Array.isArray(raw)) throw new Error('Каталог должен быть массивом');
  const books: Book[] = [];
  const ids = new Set<string>();
  for (const item of raw) {
    if (!isBook(item)) throw new Error('Некорректная запись каталога');
    if (ids.has(item.id)) throw new Error(`Повторяющийся id книги: ${item.id}`);
    ids.add(item.id);
    books.push(item);
  }
  return books;
}

function isCartLine(value: unknown): value is CartLine {
  return (
    isRecord(value) && isString(value.productId) && isPositiveInteger(value.quantity)
  );
}

export function parsePersistedCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isCartLine)
    .map((line) => ({ productId: line.productId, quantity: line.quantity }));
}

function isCustomer(value: unknown): value is Customer {
  if (!isRecord(value)) return false;
  const { receiving } = value;
  if (
    !isString(value.name) ||
    !isString(value.email) ||
    !isString(value.phone) ||
    !isString(value.comment) ||
    !isRecord(receiving)
  ) {
    return false;
  }
  if (receiving.method === 'pickup') return true;
  return (
    receiving.method === 'delivery' &&
    isString(receiving.city) &&
    isString(receiving.address)
  );
}

function isOrderItem(value: unknown): value is OrderItem {
  return (
    isRecord(value) &&
    isString(value.productId) &&
    isString(value.title) &&
    isString(value.author) &&
    isFiniteNumber(value.unitPrice) &&
    (value.oldUnitPrice === null || isFiniteNumber(value.oldUnitPrice)) &&
    isPositiveInteger(value.quantity)
  );
}

function isTotals(value: unknown): value is OrderTotals {
  return (
    isRecord(value) &&
    isFiniteNumber(value.count) &&
    isFiniteNumber(value.subtotal) &&
    isFiniteNumber(value.discount) &&
    isFiniteNumber(value.total)
  );
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) return false;
  const { items } = value;
  return (
    isString(value.id) &&
    isPositiveInteger(value.number) &&
    isString(value.createdAt) &&
    !Number.isNaN(Date.parse(value.createdAt)) &&
    Array.isArray(items) &&
    items.every(isOrderItem) &&
    isCustomer(value.customer) &&
    isTotals(value.totals)
  );
}

export function parseOrders(raw: unknown): Order[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const orders: Order[] = [];
  for (const item of raw) {
    if (!isOrder(item) || seen.has(item.id)) continue;
    seen.add(item.id);
    orders.push(item);
  }
  return orders;
}
