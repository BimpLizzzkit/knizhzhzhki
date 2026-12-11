import type { Customer, DeliveryMethod } from './types';

export type CheckoutForm = {
  name: string;
  email: string;
  phone: string;
  method: DeliveryMethod;
  city: string;
  address: string;
  comment: string;
};

export type CheckoutField = keyof CheckoutForm;

export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export const EMPTY_FORM: CheckoutForm = {
  name: '',
  email: '',
  phone: '',
  method: 'pickup',
  city: '',
  address: '',
  comment: '',
};

export const LIMITS: Readonly<Record<'nameMin' | 'nameMax' | 'cityMax' | 'addressMax' | 'commentMax', number>> = {
  nameMin: 2,
  nameMax: 60,
  cityMax: 60,
  addressMax: 200,
  commentMax: 300,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS = /^[\d\s()+-]+$/;
const PHONE_PATTERN = /^(?:\+7|7|8)(\d{10})$/;

export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!PHONE_ALLOWED_CHARS.test(trimmed)) return null;
  const compact = trimmed.replace(/[\s()-]/g, '');
  const match = PHONE_PATTERN.exec(compact);
  if (!match) return null;
  return `+7${match[1] ?? ''}`;
}

export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {};

  const name = form.name.trim();
  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) {
    errors.name = `Введите имя от ${LIMITS.nameMin} до ${LIMITS.nameMax} символов`;
  }

  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Введите email в формате name@example.ru';
  }

  if (normalizePhone(form.phone) === null) {
    errors.phone = 'Введите российский номер, например +7 (900) 123-45-67';
  }

  if (form.method === 'delivery') {
    const city = form.city.trim();
    if (city === '') errors.city = 'Укажите город доставки';
    else if (city.length > LIMITS.cityMax) {
      errors.city = `Не более ${LIMITS.cityMax} символов`;
    }
    const address = form.address.trim();
    if (address === '') errors.address = 'Укажите адрес доставки';
    else if (address.length > LIMITS.addressMax) {
      errors.address = `Не более ${LIMITS.addressMax} символов`;
    }
  }

  if (form.comment.trim().length > LIMITS.commentMax) {
    errors.comment = `Комментарий не длиннее ${LIMITS.commentMax} символов`;
  }

  return errors;
}

export function hasErrors(errors: CheckoutErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function toCustomer(form: CheckoutForm): Customer | null {
  if (hasErrors(validateCheckout(form))) return null;
  const phone = normalizePhone(form.phone);
  if (phone === null) return null;
  const base = {
    name: form.name.trim(),
    email: form.email.trim(),
    phone,
    comment: form.comment.trim(),
  };
  if (form.method === 'pickup') return { ...base, receiving: { method: 'pickup' } };
  return {
    ...base,
    receiving: {
      method: 'delivery',
      city: form.city.trim(),
      address: form.address.trim(),
    },
  };
}
