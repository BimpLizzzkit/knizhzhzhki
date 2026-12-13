import { MAX_QUANTITY, MIN_QUANTITY } from '../domain/types';

type Props = { id: string; value: number; onChange: (value: number) => void };

const OPTIONS = Array.from({ length: MAX_QUANTITY - MIN_QUANTITY + 1 }, (_, i) => MIN_QUANTITY + i);

export function QuantitySelect({ id, value, onChange }: Props) {
  return (
    <div className="field field--inline">
      <label htmlFor={id}>Количество</label>
      <select id={id} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {OPTIONS.map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </div>
  );
}
