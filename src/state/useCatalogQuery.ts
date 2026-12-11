import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EMPTY_QUERY, parseCatalogQuery, toSearchParams } from '../domain/catalogQuery';
import type { CatalogQuery } from '../domain/types';

export type QueryUpdate = (patch: Partial<CatalogQuery>, options?: { replace?: boolean }) => void;

export function useCatalogQuery() {
  const [params, setParams] = useSearchParams();
  const query = useMemo(() => parseCatalogQuery(params), [params]);

  const update = useCallback<QueryUpdate>(
    (patch, options) => {
      setParams(toSearchParams({ ...query, ...patch }), { replace: options?.replace ?? false });
    },
    [query, setParams],
  );

  const resetFilters = useCallback(() => {
    setParams(toSearchParams({ ...EMPTY_QUERY, sort: query.sort }));
  }, [query.sort, setParams]);

  return { query, update, resetFilters };
}
