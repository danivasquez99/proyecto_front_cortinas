<<<<<<< HEAD
import React from 'react';
import Link from '../../atoms/Link/Link';

const MainMenu = () => (
  <div className="main-menu">
    <ul>
      <li><Link to="/semanau/home">Home</Link></li>
      <li><Link to="/semanau/calendario">Calendario</Link></li>
      <li><Link to="/semanau/nosotros">Nosotros</Link></li>
      <li><Link to="/users/">Usuarios</Link></li>
    </ul>
    <p>Si crees en ti mismo ya has ganado.</p>
  </div>
);

export default MainMenu;
=======
// src/components/MainMenu/MainMenu.jsx
import React, { useState } from 'react';
import Link from '../../atoms/Link/Link';
import { userName, menuSections } from './menuLogic';
import './style.css';

const MainMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {!isOpen && (
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          onClick={toggleMenu}
        >
          <i className="fas fa-bars fa-lg"></i>
        </button>
      )}

      <nav className={`sidebar-menu ${isOpen ? 'open' : ''}`}>
        {isOpen && (
          <button
            className="exit-toggle"
            aria-label="Cerrar menú"
            onClick={toggleMenu}
          >
            <i className="fas fa-times fa-lg"></i>
          </button>
        )}

        <div className="menu-header">
          <h3>Hola,</h3>
          <p className="username-text">{userName}</p>
        </div>

        <hr />

        {menuSections.map(({ title, items }) => (
          <div key={title} className="menu-section">
            <h3>{title}</h3>
            <ul>
              {items.map(({ label, to, external }) => (
                <li key={label}>
                  {external ? (
                    <a
                      href={to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={toggleMenu}
                    >
                      {label}
                    </a>
                  ) : (
                    <Link to={to} onClick={toggleMenu}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <hr />
          </div>
        ))}
      </nav>

      {isOpen && <div className="backdrop" onClick={toggleMenu} />}
    </>
  );
};

export default MainMenu;
>>>>>>> dev
