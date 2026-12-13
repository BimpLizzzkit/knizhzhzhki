import { TextField } from '../TextField';
import { LIMITS, type CheckoutErrors, type CheckoutField, type CheckoutForm } from '../../domain/validation';
import type { DeliveryMethod } from '../../domain/types';
import { fieldId } from '../../state/useCheckout';

type Props = {
  form: CheckoutForm;
  errors: CheckoutErrors;
  setField: <K extends CheckoutField>(field: K, value: CheckoutForm[K]) => void;
};

const METHODS: { value: DeliveryMethod; label: string }[] = [
  { value: 'pickup', label: 'Самовывоз' },
  { value: 'delivery', label: 'Доставка' },
];

export function CheckoutFields({ form, errors, setField }: Props) {
  return (
    <>
      <TextField
        id={fieldId('name')}
        label="Имя"
        value={form.name}
        onChange={(v) => setField('name', v)}
        error={errors.name}
        autoComplete="name"
        required
      />
      <TextField
        id={fieldId('email')}
        label="Email"
        type="email"
        value={form.email}
        onChange={(v) => setField('email', v)}
        error={errors.email}
        autoComplete="email"
        required
      />
      <TextField
        id={fieldId('phone')}
        label="Телефон"
        type="tel"
        value={form.phone}
        onChange={(v) => setField('phone', v)}
        error={errors.phone}
        hint="Российский номер, например +7 (900) 123-45-67"
        autoComplete="tel"
        required
      />

      <fieldset className="radio-group">
        <legend>Способ получения</legend>
        {METHODS.map(({ value, label }) => (
          <label key={value} className="check">
            <input
              type="radio"
              name="method"
              value={value}
              checked={form.method === value}
              onChange={() => setField('method', value)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {form.method === 'delivery' && (
        <>
          <TextField
            id={fieldId('city')}
            label="Город"
            value={form.city}
            onChange={(v) => setField('city', v)}
            error={errors.city}
            autoComplete="address-level2"
            required
          />
          <TextField
            id={fieldId('address')}
            label="Адрес"
            value={form.address}
            onChange={(v) => setField('address', v)}
            error={errors.address}
            hint="Улица, дом, квартира"
            autoComplete="street-address"
            required
          />
        </>
      )}

      <TextField
        id={fieldId('comment')}
        label="Комментарий"
        value={form.comment}
        onChange={(v) => setField('comment', v)}
        error={errors.comment}
        hint={`Необязательно, ${form.comment.length} из ${LIMITS.commentMax} символов`}
        multiline
      />
    </>
  );
}
