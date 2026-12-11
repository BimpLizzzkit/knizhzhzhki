import type { CartEntry, CartSummary } from './cart';
import type { Customer, Order, OrderItem } from './types';

export function nextOrderNumber(orders: Order[]): number {
  return orders.reduce((max, order) => Math.max(max, order.number), 0) + 1;
}

export function entriesToItems(entries: CartEntry[]): OrderItem[] {
  return entries.map(({ book, quantity }) => ({
    productId: book.id,
    title: book.title,
    author: book.author,
    unitPrice: book.price,
    oldUnitPrice: book.oldPrice,
    quantity,
  }));
}

export function buildOrder(
  summary: CartSummary,
  customer: Customer,
  existingOrders: Order[],
  now: Date,
): Order {
  const number = nextOrderNumber(existingOrders);
  const items = entriesToItems(summary.entries);
  return {
    id: String(number),
    number,
    createdAt: now.toISOString(),
    items,
    customer,
    totals: {
      count: summary.count,
      subtotal: summary.subtotal,
      discount: summary.discount,
      total: summary.total,
    },
  };
}

export function sortOrdersNewestFirst(orders: Order[]): Order[] {
  return [...orders].sort((a, b) => b.number - a.number);
}
