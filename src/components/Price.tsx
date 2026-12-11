import { discountPercent, formatPrice } from '../domain/money';

type Props = { price: number; oldPrice: number | null; showPercent?: boolean };

export function Price({ price, oldPrice, showPercent = false }: Props) {
  const percent = discountPercent(price, oldPrice);
  return (
    <p className="price">
      <span className="price__now">{formatPrice(price)}</span>
      {oldPrice !== null && percent > 0 && (
        <>
          <s className="price__old">
            <span className="sr-only">Старая цена: </span>
            {formatPrice(oldPrice)}
          </s>
          {showPercent && <span className="price__discount">Скидка {percent}%</span>}
        </>
      )}
    </p>
  );
}
