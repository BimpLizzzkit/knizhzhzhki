import type { Book } from '../domain/types';

export function Cover({ book }: { book: Book }) {
  if (!book.cover.startsWith('#')) {
    return <img className="cover cover--image" src={book.cover} alt="" loading="lazy" />;
  }
  return (
    <div className="cover" style={{ backgroundColor: book.cover }} aria-hidden="true">
      <span className="cover__title">{book.title}</span>
      <span className="cover__author">{book.author}</span>
    </div>
  );
}
