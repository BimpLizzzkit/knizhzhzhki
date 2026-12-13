import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  EMPTY_FORM,
  hasErrors,
  toCustomer,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutField,
  type CheckoutForm,
} from '../domain/validation';
import { useCart } from './cartState';
import { useOrders } from './ordersState';

export type BlockedReason = 'empty' | 'unavailable';

const FIELD_ORDER: CheckoutField[] = ['name', 'email', 'phone', 'city', 'address', 'comment'];

export function fieldId(field: CheckoutField): string {
  return `checkout-${field}`;
}

export function useCheckout() {
  const cart = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [attempted, setAttempted] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const allErrors = validateCheckout(form);
  const errors: CheckoutErrors = attempted ? allErrors : {};
  const { summary } = cart;
  const blockedReason: BlockedReason | null =
    summary.count === 0 ? 'empty' : summary.hasUnavailable ? 'unavailable' : null;

  function setField<K extends CheckoutField>(field: K, value: CheckoutForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setSaveFailed(false);
    if (blockedReason !== null) return;

    if (hasErrors(allErrors)) {
      const first = FIELD_ORDER.find((field) => allErrors[field] !== undefined);
      if (first) document.getElementById(fieldId(first))?.focus();
      return;
    }
    const customer = toCustomer(form);
    if (customer === null) return;

    const order = placeOrder(summary, customer);
    if (order === null) {
      setSaveFailed(true);
      return;
    }
    cart.clear();
    navigate(`/order/${order.id}`, { replace: true });
  }

  return { form, errors, setField, submit, blockedReason, saveFailed, summary };
}
