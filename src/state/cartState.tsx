import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  addToCart,
  removeLine,
  setLineQuantity,
  summarizeCart,
  type CartSummary,
} from '../domain/cart';
import type { Book, CartLine } from '../domain/types';
import { loadCart, saveCart } from '../storage/cartStorage';
import { useCatalog } from './useCatalog';

type CartApi = {
  lines: CartLine[];
  summary: CartSummary;
  add: (book: Book, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const books = useCatalog();
  const [lines, setLines] = useState<CartLine[]>(() => loadCart(books));
  const latest = useRef(lines);

  const commit = useCallback((next: CartLine[]) => {
    if (next === latest.current) return;
    latest.current = next;
    saveCart(next);
    setLines(next);
  }, []);

  const api = useMemo<CartApi>(
    () => ({
      lines,
      summary: summarizeCart(lines, books),
      add: (book, quantity) => commit(addToCart(latest.current, book, quantity)),
      setQuantity: (productId, quantity) =>
        commit(setLineQuantity(latest.current, books, productId, quantity)),
      remove: (productId) => commit(removeLine(latest.current, productId)),
      clear: () => commit([]),
    }),
    [lines, books, commit],
  );

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const api = useContext(CartContext);
  if (!api) throw new Error('useCart нужно вызывать внутри CartProvider');
  return api;
}
