import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

const NavbarServicios = () => {
  return (
    <nav className="navbar-servicios">
      <div className="navbar-logo">
        <img
          src="https://i.ibb.co/7d4ms5Dd/Servicios-Logo.jpg"
          alt="Logo Cortinas"
          className="navbar-logo-img"
        />
        <span className="navbar-brand-text">Cortinas DecoPococí</span>
      </div>
      <div className="navbar-links">
        <a href="/">Inicio</a>
        <a href="/info">Sobre Nosotros</a>
        <a href="/users/list">Usuarios</a>
        <a href="/services">Servicios</a>
        <a href="/products">Productos</a>
        <a href="/promotions/list">Promociones</a>
        <a href="/rolesPermissions">Roles y Permisos</a>
      </div>

      
    </nav>
  );
};

export default NavbarServicios;
