import { Link } from 'react-router-dom';
import type { CartEntry } from '../domain/cart';
import { formatPrice } from '../domain/money';
import { MAX_QUANTITY, MIN_QUANTITY } from '../domain/types';
import { useCart } from '../state/cartState';

export function CartLineRow({ entry }: { entry: CartEntry }) {
  const { book, quantity } = entry;
  const cart = useCart();
  const canIncrease = book.inStock && quantity < MAX_QUANTITY;

  return (
    <li className="cart-line">
      <div className="cart-line__info">
        <Link className="cart-line__title" to={`/product/${book.id}`}>
          {book.title}
        </Link>
        <span className="cart-line__author">{book.author}</span>
        <span className="cart-line__unit">{formatPrice(book.price)} за штуку</span>
        {!book.inStock && (
          <span className="badge badge--warn">
            Нет в наличии: удалите позицию, чтобы оформить заказ
          </span>
        )}
      </div>
      <div className="cart-line__qty" role="group" aria-label={`Количество: ${book.title}`}>
        <button
          type="button"
          className="button button--ghost"
          aria-label={`Уменьшить количество: ${book.title}`}
          disabled={quantity <= MIN_QUANTITY}
          onClick={() => cart.setQuantity(book.id, quantity - 1)}
        >
          −
        </button>
        <output aria-live="polite">{quantity}</output>
        <button
          type="button"
          className="button button--ghost"
          aria-label={`Увеличить количество: ${book.title}`}
          disabled={!canIncrease}
          onClick={() => cart.setQuantity(book.id, quantity + 1)}
        >
          +
        </button>
      </div>
      <p className="cart-line__sum">{formatPrice(book.price * quantity)}</p>
      <button
        type="button"
        className="button button--link"
        aria-label={`Удалить из корзины: ${book.title}`}
        onClick={() => cart.remove(book.id)}
      >
        Удалить
      </button>
    </li>
  );
}
