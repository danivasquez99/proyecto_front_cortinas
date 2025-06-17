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
<<<<<<< HEAD
        <a href="/">Inicio</a>
        <a href="/info">Sobre Nosotros</a>
        <a href="/users/list">Usuarios</a>
        <a href="/services">Servicios</a>
        <a href="/products">Productos</a>
        <a href="/promotions/list">Promociones</a>
        <a href="/rolesPermissions">Roles y Permisos</a>
=======
        <Link to="/">Inicio</Link>
        <Link to="/about">Sobre Nosotros</Link>

        {/* Menú Productos con subcategorías */}
        <div className="nav-item-dropdown">
          <Link to="/products" className="nav-link-dropdown">
            Productos ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/products/list" className="dropdown-item">Listado Productos</Link>
            <Link to="/products/new" className="dropdown-item">Nuevo Producto</Link>
            {/* No pongo Edit porque requiere id */}
          </div>
        </div>

        {/* Menú Órdenes con subcategorías */}
        <div className="nav-item-dropdown">
          <Link to="/order/list" className="nav-link-dropdown">
            Órdenes ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/order/list" className="dropdown-item">Listado Órdenes</Link>
            <Link to="/orders/new" className="dropdown-item">Nueva Orden</Link>
          </div>
        </div>

        {/* Menú Servicios con subcategorías */}
        <div className="nav-item-dropdown">
          <Link to="/services" className="nav-link-dropdown">
            Servicios ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/services/admin" className="dropdown-item">Administrar Servicios</Link>
            {/* Aquí editas la ruta para "Administrar Servicios" */}
          </div>
        </div>

        {/* Menú Cotizaciones con subcategorías */}
        <div className="nav-item-dropdown">
          <Link to="/services/quotation" className="nav-link-dropdown">
            Cotizaciones ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/QuotationActive" className="dropdown-item">Cotizaciones Activas</Link>
            <Link to="/adminMaterial" className="dropdown-item">Inventario</Link>
            {/* Aquí editas las rutas para "Cotizaciones Activas" e "Inventario" */}
          </div>
        </div>
>>>>>>> c65a4856407f82a0423a37eaed7b9706c0c3899f
      </div>

      
    </nav>
  );
};

export default NavbarServicios;
