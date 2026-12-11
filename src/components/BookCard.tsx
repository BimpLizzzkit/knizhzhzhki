import { Link } from 'react-router-dom';
import { quantityInCart } from '../domain/cart';
import { formatRating } from '../domain/format';
import { MAX_QUANTITY, type Book } from '../domain/types';
import { useCart } from '../state/cartState';
import { Cover } from './Cover';
import { Price } from './Price';

export function BookCard({ book }: { book: Book }) {
  const cart = useCart();
  const inCart = quantityInCart(cart.lines, book.id);
  const atLimit = inCart >= MAX_QUANTITY;

  return (
    <article className="card">
      <Link className="card__cover" to={`/product/${book.id}`} tabIndex={-1} aria-hidden="true">
        <Cover book={book} />
      </Link>
      <h2 className="card__title">
        <Link to={`/product/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="card__author">{book.author}</p>
      <p className="card__rating">
        <span aria-hidden="true">★</span> {formatRating(book.rating)}
        <span className="sr-only"> из 5</span>
      </p>
      <Price price={book.price} oldPrice={book.oldPrice} />
      {book.inStock ? (
        <div className="card__actions">
          <button
            type="button"
            className="button"
            disabled={atLimit}
            onClick={() => cart.add(book, 1)}
          >
            В корзину
          </button>
          <span className="card__incart" role="status">
            {inCart > 0 && (atLimit ? `В корзине максимум: ${inCart}` : `В корзине: ${inCart}`)}
          </span>
        </div>
      ) : (
        <p className="badge badge--muted">Нет в наличии</p>
      )}
    </article>
  );
}
