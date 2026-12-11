import rawCatalog from '../data/books.json';
import type { Book } from '../domain/types';
import { parseCatalog } from './guards';

const unknownCatalog: unknown = rawCatalog;

export const CATALOG: Book[] = parseCatalog(unknownCatalog);
