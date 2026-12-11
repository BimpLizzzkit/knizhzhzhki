import type { Book } from '../domain/types';
import { CATALOG } from '../storage/catalogSource';

export function useCatalog(): Book[] {
  return CATALOG;
}
