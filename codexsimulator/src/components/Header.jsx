import React from 'react';

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Spaarsimulator startpagina">
        <img
          src="/europabank-logo.svg"
          alt="Europabank"
          className="brand-logo"
        />
      </a>
      <span className="header-badge">Spaarsimulator</span>
    </header>
  );
}

export default Header;
