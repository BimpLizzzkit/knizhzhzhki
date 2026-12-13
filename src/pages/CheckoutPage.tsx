import { Link } from 'react-router-dom';
import { CheckoutFields } from '../components/checkout/CheckoutFields';
import { OrderItemsList } from '../components/OrderItemsList';
import { Totals } from '../components/Totals';
import { entriesToItems } from '../domain/order';
import { useCheckout, type BlockedReason } from '../state/useCheckout';
import { useDocumentTitle } from '../state/useDocumentTitle';

function BlockedNotice({ reason }: { reason: BlockedReason }) {
  return (
    <p className="badge badge--warn" role="status">
      {reason === 'empty'
        ? 'Корзина пуста, оформить заказ нельзя. '
        : 'В корзине есть книги не в наличии, оформить заказ нельзя. '}
      <Link to={reason === 'empty' ? '/' : '/cart'}>
        {reason === 'empty' ? 'Перейти в каталог' : 'Открыть корзину'}
      </Link>
    </p>
  );
}

export function CheckoutPage() {
  useDocumentTitle('Оформление заказа');
  const { form, errors, setField, submit, blockedReason, saveFailed, summary } = useCheckout();
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      <h1 className="page__title">Оформление заказа</h1>
      <div className="checkout">
        <form className="checkout__form" noValidate onSubmit={submit} aria-label="Данные покупателя">
          {hasErrors && (
            <p className="form-alert" role="alert">
              Проверьте поля формы: есть ошибки.
            </p>
          )}
          {saveFailed && (
            <p className="form-alert" role="alert">
              Не удалось сохранить заказ в браузере. Проверьте, что хранилище доступно, и повторите.
            </p>
          )}
          <CheckoutFields form={form} errors={errors} setField={setField} />
          {blockedReason !== null && <BlockedNotice reason={blockedReason} />}
          <button type="submit" className="button" disabled={blockedReason !== null}>
            Подтвердить заказ
          </button>
        </form>
        <aside className="checkout__summary" aria-label="Состав заказа">
          <h2>Ваш заказ</h2>
          <OrderItemsList items={entriesToItems(summary.entries)} />
          <Totals totals={summary} />
        </aside>
      </div>
    </>
  );
}
