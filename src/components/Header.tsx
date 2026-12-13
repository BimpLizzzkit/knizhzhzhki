import { Link, NavLink } from 'react-router-dom';
import { STORE_NAME } from '../config';
import { useCart } from '../state/cartState';

export function Header() {
  const { summary } = useCart();
  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__brand" to="/">
          <img
            className="header__logo"
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt=""
            width="40"
            height="48"
          />
          <span className="header__name">{STORE_NAME}</span>
        </Link>
        <nav className="header__nav" aria-label="Основная навигация">
          <NavLink to="/cart" aria-label={`Корзина, товаров: ${summary.count}`}>
            Корзина
            <span className="header__count">{summary.count}</span>
          </NavLink>
          <NavLink to="/orders">Мои заказы</NavLink>
        </nav>
      </div>
    </header>
  );
}
