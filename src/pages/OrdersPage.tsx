import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { formatOrderDate, pluralize } from '../domain/format';
import { formatPrice } from '../domain/money';
import { useOrders } from '../state/ordersState';
import { useDocumentTitle } from '../state/useDocumentTitle';

export function OrdersPage() {
  useDocumentTitle('Мои заказы');
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <EmptyState
        title="Заказов пока нет"
        action={
          <Link className="button" to="/">
            Перейти в каталог
          </Link>
        }
      >
        Оформленные заказы появятся здесь.
      </EmptyState>
    );
  }

  return (
    <>
      <h1 className="page__title">Мои заказы</h1>
      <ul className="orders">
        {orders.map((order) => (
          <li key={order.id} className="orders__row">
            <Link className="orders__number" to={`/order/${order.id}`}>
              Заказ № {order.number}
            </Link>
            <time dateTime={order.createdAt}>{formatOrderDate(order.createdAt)}</time>
            <span>
              {order.items.length} {pluralize(order.items.length, ['позиция', 'позиции', 'позиций'])}
            </span>
            <strong>{formatPrice(order.totals.total)}</strong>
          </li>
        ))}
      </ul>
    </>
  );
}
