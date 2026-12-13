import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { OrderItemsList } from '../components/OrderItemsList';
import { Totals } from '../components/Totals';
import { formatOrderDate } from '../domain/format';
import type { Order } from '../domain/types';
import { useOrders } from '../state/ordersState';
import { useDocumentTitle } from '../state/useDocumentTitle';

function OrderNotFound() {
  useDocumentTitle('Заказ не найден');
  return (
    <EmptyState
      title="Заказ не найден"
      action={
        <Link className="button" to="/orders">
          К истории заказов
        </Link>
      }
    >
      В этом браузере нет заказа с таким номером.
    </EmptyState>
  );
}

function OrderDetails({ order }: { order: Order }) {
  useDocumentTitle(`Заказ № ${order.number}`);
  const { customer } = order;
  return (
    <article className="order">
      <h1 className="page__title">Заказ № {order.number}</h1>
      <p className="order__date">
        Оформлен <time dateTime={order.createdAt}>{formatOrderDate(order.createdAt)}</time>
      </p>

      <h2>Состав заказа</h2>
      <OrderItemsList items={order.items} />
      <Totals totals={order.totals} />

      <h2>Получатель</h2>
      <dl className="order__contacts">
        <div>
          <dt>Имя</dt>
          <dd>{customer.name}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{customer.email}</dd>
        </div>
        <div>
          <dt>Телефон</dt>
          <dd>{customer.phone}</dd>
        </div>
        <div>
          <dt>Способ получения</dt>
          <dd>{customer.receiving.method === 'pickup' ? 'Самовывоз' : 'Доставка'}</dd>
        </div>
        {customer.receiving.method === 'delivery' && (
          <>
            <div>
              <dt>Город</dt>
              <dd>{customer.receiving.city}</dd>
            </div>
            <div>
              <dt>Адрес</dt>
              <dd>{customer.receiving.address}</dd>
            </div>
          </>
        )}
        {customer.comment !== '' && (
          <div>
            <dt>Комментарий</dt>
            <dd>{customer.comment}</dd>
          </div>
        )}
      </dl>
      <p>
        <Link to="/orders">Все заказы</Link>
      </p>
    </article>
  );
}

export function OrderPage() {
  const { id = '' } = useParams();
  const { findOrder } = useOrders();
  const order = findOrder(id);
  return order ? <OrderDetails order={order} /> : <OrderNotFound />;
}
