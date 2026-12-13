import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { CartSummary } from '../domain/cart';
import { buildOrder, sortOrdersNewestFirst } from '../domain/order';
import type { Customer, Order } from '../domain/types';
import { loadOrders, saveOrders } from '../storage/orderStorage';

type OrdersApi = {
  orders: Order[];
  findOrder: (id: string) => Order | undefined;
  placeOrder: (summary: CartSummary, customer: Customer) => Order | null;
};

const OrdersContext = createContext<OrdersApi | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const latest = useRef(orders);

  const placeOrder = useCallback((summary: CartSummary, customer: Customer) => {
    const order = buildOrder(summary, customer, latest.current, new Date());
    const next = [...latest.current, order];
    if (!saveOrders(next)) return null;
    latest.current = next;
    setOrders(next);
    return order;
  }, []);

  const api = useMemo<OrdersApi>(
    () => ({
      orders: sortOrdersNewestFirst(orders),
      findOrder: (id) => orders.find((order) => order.id === id),
      placeOrder,
    }),
    [orders, placeOrder],
  );

  return <OrdersContext.Provider value={api}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersApi {
  const api = useContext(OrdersContext);
  if (!api) throw new Error('useOrders нужно вызывать внутри OrdersProvider');
  return api;
}
