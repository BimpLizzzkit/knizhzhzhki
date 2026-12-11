import { useMemo } from 'react';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';
import { FilterPanel } from '../components/catalog/FilterPanel';
import { selectBooks } from '../domain/catalog';
import { pluralize } from '../domain/format';
import { useCatalog } from '../state/useCatalog';
import { useCatalogQuery } from '../state/useCatalogQuery';
import { useDocumentTitle } from '../state/useDocumentTitle';

export function CatalogPage() {
  useDocumentTitle('Каталог книг');
  const books = useCatalog();
  const { query, update, resetFilters } = useCatalogQuery();
  const visible = useMemo(() => selectBooks(books, query), [books, query]);

  return (
    <>
      <h1 className="page__title">Каталог</h1>
      <FilterPanel query={query} update={update} onReset={resetFilters} />
      <p className="results-count" role="status">
        Найдено: {visible.length} {pluralize(visible.length, ['книга', 'книги', 'книг'])}
      </p>
      {visible.length === 0 ? (
        <EmptyState
          title="Ничего не найдено"
          action={
            <button type="button" className="button" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          }
        >
          Попробуйте изменить поисковый запрос или снять часть фильтров.
        </EmptyState>
      ) : (
        <ul className="grid">
          {visible.map((book) => (
            <li key={book.id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
