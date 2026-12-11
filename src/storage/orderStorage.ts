import type { Order } from '../domain/types';
import { parseOrders } from './guards';
import { readJson, writeJson } from './jsonStorage';
import { STORAGE_KEYS } from './keys';

export function loadOrders(): Order[] {
  return parseOrders(readJson(STORAGE_KEYS.orders));
}

export function saveOrders(orders: Order[]): boolean {
  return writeJson(STORAGE_KEYS.orders, orders);
}
