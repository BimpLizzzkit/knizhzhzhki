import { STORE_NAME } from '../config';

export function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="/">
          <img
            className="header__logo"
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt=""
            width="40"
            height="48"
          />
          <span className="header__name">{STORE_NAME}</span>
        </a>
      </div>
    </header>
  );
}
