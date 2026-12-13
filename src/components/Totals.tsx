import { pluralize } from '../domain/format';
import { formatPrice } from '../domain/money';
import type { OrderTotals } from '../domain/types';

export function Totals({ totals }: { totals: OrderTotals }) {
  return (
    <dl className="totals">
      <div>
        <dt>Товаров</dt>
        <dd>
          {totals.count} {pluralize(totals.count, ['штука', 'штуки', 'штук'])}
        </dd>
      </div>
      <div>
        <dt>Сумма без скидки</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
      </div>
      <div>
        <dt>Скидка</dt>
        <dd>{totals.discount > 0 ? `−${formatPrice(totals.discount)}` : formatPrice(0)}</dd>
      </div>
      <div className="totals__pay">
        <dt>К оплате</dt>
        <dd>{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
