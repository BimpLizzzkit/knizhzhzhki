import { Link } from 'react-router-dom';
import { STORE_NAME } from '../config';

export function Header() {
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
      </div>
    </header>
  );
}
