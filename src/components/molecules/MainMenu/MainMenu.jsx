// src/components/MainMenu/MainMenu.jsx
import React, { useState } from 'react';
import IconSpec from '../IconSpec/IconSpec';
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
          <span className="specification">
            <IconSpec icon="menu" size="24px" />
          </span>
        </button>
      )}

      <nav className={`sidebar-menu ${isOpen ? 'open' : ''}`}>        
        {isOpen && (
          <button
            className="exit-toggle"
            aria-label="Cerrar menú"
            onClick={toggleMenu}
          >
            <span className="specification">
              <IconSpec icon="exitIcon" size="24px" />
            </span>
          </button>
        )}

        {/* Saludo */}
        <div className="menu-header">
          <h3>Hola,</h3>
          <p className="username-text">{userName}</p>
        </div>

        <hr />

        {/* Secciones dinámicas */}
        {menuSections.map(({ title, items }) => (
          <div key={title} className="menu-section">
            <h3>{title}</h3>
            <ul>
              {items.map(({ label, to, external }) => (
                <li key={label}>
                  {external ? (
                    <a href={to} target="_blank" rel="noopener noreferrer" onClick={toggleMenu}>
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