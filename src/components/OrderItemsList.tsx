import { formatPrice } from '../domain/money';
import type { OrderItem } from '../domain/types';

export function OrderItemsList({ items }: { items: OrderItem[] }) {
  return (
    <ul className="items">
      {items.map((item) => (
        <li key={item.productId} className="items__row">
          <span className="items__name">
            {item.title}
            <span className="items__author">{item.author}</span>
          </span>
          <span className="items__calc">
            {item.quantity} × {formatPrice(item.unitPrice)}
          </span>
          <span className="items__sum">{formatPrice(item.unitPrice * item.quantity)}</span>
        </li>
      ))}
    </ul>
  );
}
