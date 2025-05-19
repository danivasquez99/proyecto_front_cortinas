import React, { useState } from 'react';
import MainMenu from '../../molecules/MainMenu/MainMenu';
import './style.css'
const Navbar = () => {
  const [isMenuOpen] = useState(false);
  return (
    <nav>
      <section className={`overlay-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <div className="row">
            <MainMenu /> {/* Aquí mantienes el MainMenu */}
          </div>
        </div>
      </section>
    </nav>
  );
};

export default Navbar;
