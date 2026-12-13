import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Cover } from '../components/Cover';
import { EmptyState } from '../components/EmptyState';
import { Price } from '../components/Price';
import { QuantitySelect } from '../components/QuantitySelect';
import { quantityInCart } from '../domain/cart';
import { findBook } from '../domain/catalog';
import { formatRating } from '../domain/format';
import { MAX_QUANTITY, type Book } from '../domain/types';
import { useCart } from '../state/cartState';
import { useCatalog } from '../state/useCatalog';
import { useDocumentTitle } from '../state/useDocumentTitle';

function ProductNotFound() {
  useDocumentTitle('Товар не найден');
  return (
    <EmptyState
      title="Товар не найден"
      action={
        <Link className="button" to="/">
          В каталог
        </Link>
      }
    >
      Такой книги нет в каталоге. Возможно, ссылка устарела.
    </EmptyState>
  );
}

function BuyBox({ book }: { book: Book }) {
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const inCart = quantityInCart(cart.lines, book.id);

  if (!book.inStock) {
    return (
      <div className="buybox">
        <p className="badge badge--muted">Нет в наличии</p>
        <p id="unavailable-reason" className="buybox__note">
          Эта книга временно закончилась, поэтому добавить её в корзину нельзя.
        </p>
        <button type="button" className="button" disabled aria-describedby="unavailable-reason">
          В корзину
        </button>
      </div>
    );
  }

  return (
    <div className="buybox">
      <QuantitySelect id="quantity" value={quantity} onChange={setQuantity} />
      <button type="button" className="button" onClick={() => cart.add(book, quantity)}>
        В корзину
      </button>
      <p className="buybox__note" role="status">
        {inCart > 0 && (
          <>
            В корзине: {inCart}
            {inCart >= MAX_QUANTITY && ` (максимум ${MAX_QUANTITY})`}. <Link to="/cart">Перейти в корзину</Link>
          </>
        )}
      </p>
    </div>
  );
}

function ProductDetails({ book }: { book: Book }) {
  useDocumentTitle(book.title);
  return (
    <article className="product">
      <div className="product__cover">
        <Cover book={book} />
      </div>
      <div className="product__body">
        <p className="product__back">
          <Link to="/">← Все книги</Link>
        </p>
        <h1 className="page__title">{book.title}</h1>
        <p className="product__author">{book.author}</p>
        <p className="product__genres">{book.genres.join(', ')}</p>
        <p className="card__rating">
          <span aria-hidden="true">★</span> {formatRating(book.rating)}
          <span className="sr-only"> из 5</span>
        </p>
        <Price price={book.price} oldPrice={book.oldPrice} showPercent />
        <BuyBox book={book} />
        <p className="product__description">{book.description}</p>
        <dl className="product__meta">
          <div>
            <dt>Страниц</dt>
            <dd>{book.pages}</dd>
          </div>
          <div>
            <dt>Год издания</dt>
            <dd>{book.year}</dd>
          </div>
          <div>
            <dt>Наличие</dt>
            <dd>{book.inStock ? 'Есть в наличии' : 'Нет в наличии'}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function ProductPage() {
  const { id = '' } = useParams();
  const book = findBook(useCatalog(), id);
  return book ? <ProductDetails key={book.id} book={book} /> : <ProductNotFound />;
}
