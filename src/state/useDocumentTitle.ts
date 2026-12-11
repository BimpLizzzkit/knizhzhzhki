import { useEffect } from 'react';
import { STORE_NAME } from '../config';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} — ${STORE_NAME}`;
  }, [title]);
}
