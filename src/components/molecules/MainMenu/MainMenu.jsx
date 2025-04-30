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