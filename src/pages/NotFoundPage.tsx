import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { useDocumentTitle } from '../state/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Страница не найдена');
  return (
    <EmptyState
      title="Страница не найдена"
      action={
        <Link className="button" to="/">
          В каталог
        </Link>
      }
    >
      Ошибка 404: такого адреса в магазине нет.
    </EmptyState>
  );
}
