import { Link } from 'react-router-dom';
import { CartLineRow } from '../components/CartLineRow';
import { EmptyState } from '../components/EmptyState';
import { Totals } from '../components/Totals';
import { useCart } from '../state/cartState';
import { useDocumentTitle } from '../state/useDocumentTitle';

export function CartPage() {
  useDocumentTitle('Корзина');
  const { summary } = useCart();

  if (summary.entries.length === 0) {
    return (
      <EmptyState
        title="Корзина пуста"
        action={
          <Link className="button" to="/">
            Перейти в каталог
          </Link>
        }
      >
        Добавьте книги из каталога, и они появятся здесь.
      </EmptyState>
    );
  }

  return (
    <>
      <h1 className="page__title">Корзина</h1>
      <div className="cart">
        <ul className="cart__lines">
          {summary.entries.map((entry) => (
            <CartLineRow key={entry.book.id} entry={entry} />
          ))}
        </ul>
        <aside className="cart__summary" aria-label="Итог заказа">
          <Totals totals={summary} />
          {summary.hasUnavailable ? (
            <>
              <p className="badge badge--warn" role="status">
                В корзине есть книги не в наличии. Удалите их, чтобы оформить заказ.
              </p>
              <button type="button" className="button" disabled>
                Оформить заказ
              </button>
            </>
          ) : (
            <Link className="button" to="/checkout">
              Оформить заказ
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}
