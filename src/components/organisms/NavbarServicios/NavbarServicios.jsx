import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./style.css";
import LoggedUserMenu from "../../../pages/UserPages/LoggedUserMenu/LoggedUserMenu";
import { getUser } from "../../../services/AuthenticationService";

const NavbarServicios = () => {
  const location = useLocation();
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    // Actualizar datos del usuario al cambiar ruta
    setUser(getUser());
  }, [location.pathname]);

  const isAdmin = user?.role === "admin"; // Asegúrate que el backend devuelve 'admin'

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
        <Link to="/">Inicio</Link>
        <Link to="/info">Sobre Nosotros</Link>
        <Link to="/services">Servicios</Link>

        {/* Menú Productos con dropdown, pero solo subitems para admin */}
        <div className="nav-item-dropdown">
          <Link to="/products" className="nav-link-dropdown">
            Productos ▼
          </Link>
          {isAdmin && (
            <div className="dropdown-menu">
              <Link to="/products/list" className="dropdown-item">Listado Productos</Link>
              <Link to="/products/new" className="dropdown-item">Nuevo Producto</Link>
            </div>
          )}
        </div>

        {/* Menú Órdenes solo visible para admin */}
        {isAdmin && (
          <div className="nav-item-dropdown">
            <Link to="/order/list" className="nav-link-dropdown">
              Órdenes ▼
            </Link>
            <div className="dropdown-menu">
              <Link to="/order/list" className="dropdown-item">Listado Órdenes</Link>
              <Link to="/orders/new" className="dropdown-item">Nueva Orden</Link>
            </div>
          </div>
        )}

        {/* Menú Servicios */}
        <div className="nav-item-dropdown">
          <Link to="/services" className="nav-link-dropdown">
            Servicios ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/services/admin" className="dropdown-item">Administrar Servicios</Link>
          </div>
        </div>

        {/* Menú Cotizaciones */}
        <div className="nav-item-dropdown">
          <Link to="/services/quotation" className="nav-link-dropdown">
            Cotizaciones ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/QuotationActive" className="dropdown-item">Cotizaciones Activas</Link>
            <Link to="/adminMaterial" className="dropdown-item">Inventario</Link>
          </div>
        </div>

        {/* Nuevas rutas */}
        <Link to="/list-users">Usuarios</Link>
        <Link to="/promotions/list">Promociones</Link>
        {isAdmin && <Link to="/rolesPermissions">Roles y Permisos</Link>}
        {/* Menú Sorteos con dropdown, operaciones CRUD solo para admin */}
<div className="nav-item-dropdown">
  <Link to="/raffles/list" className="nav-link-dropdown">
    Sorteos ▼
  </Link>
  {isAdmin && (
    <div className="dropdown-menu">
      <Link to="/raffles/list" className="dropdown-item">Listado Sorteos</Link>
      <Link to="/raffles/new" className="dropdown-item">Nuevo Sorteo</Link>
    </div>
  )}
</div>

        <LoggedUserMenu />
      </div>
    </nav>
  );
};

export default NavbarServicios;
