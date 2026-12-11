import { hasActiveFilters } from '../../domain/catalogQuery';
import { GENRES, SORT_KEYS, type CatalogQuery, type Genre, type SortKey } from '../../domain/types';
import type { QueryUpdate } from '../../state/useCatalogQuery';

type Props = {
  query: CatalogQuery;
  update: QueryUpdate;
  onReset: () => void;
};

const SORT_LABELS: Record<SortKey, string> = {
  title: 'По названию',
  'price-asc': 'Сначала дешёвые',
  'price-desc': 'Сначала дорогие',
  rating: 'По рейтингу',
  'year-desc': 'Сначала новые издания',
  'year-asc': 'Сначала старые издания',
};

function toPrice(raw: string): number | null {
  const digits = raw.replace(/\D/g, '').slice(0, 9);
  return digits === '' ? null : Number(digits);
}

function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}

export function FilterPanel({ query, update, onReset }: Props) {
  function toggleGenre(genre: Genre) {
    const genres = query.genres.includes(genre)
      ? query.genres.filter((g) => g !== genre)
      : [...query.genres, genre];
    update({ genres });
  }

  return (
    <form className="filters" role="search" aria-label="Поиск и фильтры" onSubmit={(e) => e.preventDefault()}>
      <div className="field filters__search">
        <label htmlFor="search">Поиск по названию и автору</label>
        <input
          id="search"
          type="search"
          value={query.search}
          autoComplete="off"
          onChange={(e) => update({ search: e.target.value }, { replace: true })}
        />
      </div>

      <fieldset className="filters__genres">
        <legend>Жанр</legend>
        {GENRES.map((genre) => (
          <label key={genre} className="check">
            <input
              type="checkbox"
              checked={query.genres.includes(genre)}
              onChange={() => toggleGenre(genre)}
            />
            {genre}
          </label>
        ))}
      </fieldset>

      <fieldset className="filters__price">
        <legend>Цена, ₽</legend>
        <div className="field">
          <label htmlFor="min-price">От</label>
          <input
            id="min-price"
            inputMode="numeric"
            autoComplete="off"
            value={query.minPrice ?? ''}
            onChange={(e) => update({ minPrice: toPrice(e.target.value) }, { replace: true })}
          />
        </div>
        <div className="field">
          <label htmlFor="max-price">До</label>
          <input
            id="max-price"
            inputMode="numeric"
            autoComplete="off"
            value={query.maxPrice ?? ''}
            onChange={(e) => update({ maxPrice: toPrice(e.target.value) }, { replace: true })}
          />
        </div>
      </fieldset>

      <div className="filters__row">
        <label className="check">
          <input
            type="checkbox"
            checked={query.inStockOnly}
            onChange={(e) => update({ inStockOnly: e.target.checked })}
          />
          Только в наличии
        </label>
        <div className="field field--inline">
          <label htmlFor="sort">Сортировка</label>
          <select
            id="sort"
            value={query.sort}
            onChange={(e) => {
              const { value } = e.target;
              if (isSortKey(value)) update({ sort: value });
            }}
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="button button--ghost" disabled={!hasActiveFilters(query)} onClick={onReset}>
          Сбросить фильтры
        </button>
      </div>
    </form>
  );
}
