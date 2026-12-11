import type { ReactNode } from 'react';

type Props = { title: string; children?: ReactNode; action?: ReactNode };

export function EmptyState({ title, children, action }: Props) {
  return (
    <section className="empty">
      <h1 className="empty__title">{title}</h1>
      {children && <p className="empty__text">{children}</p>}
      {action}
    </section>
  );
}
