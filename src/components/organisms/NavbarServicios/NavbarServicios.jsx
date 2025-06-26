import React from "react";
import { Link,useNavigate } from "react-router-dom";
import { getUser } from "../../../services/AuthenticationService";
import LoggedUserMenu from "../../../pages/UserPages/LoggedUserMenu/LoggedUserMenu";
import "./style.css";

const NavbarServicios = () => {
  const navigate = useNavigate();
  const user = getUser();

  const promotionsPath = user?.role?.toLowerCase() === "admin" ? "/promotions/list" : "/promotions/enabled";
  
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

        {/*  
          <Link to="/users/list">Usuarios</Link>
        */}

        {/* Menú Productos con dropdown */}
        <div className="nav-item-dropdown">
          <Link to="/products" className="nav-link-dropdown">
            Productos ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/products/list" className="dropdown-item">Listado Productos</Link>
            <Link to="/products/new" className="dropdown-item">Nuevo Producto</Link>
            {/* Editar no puesto por id */}
          </div>
        </div>

        {/* Menú Órdenes con dropdown */}
        <div className="nav-item-dropdown">
          <Link to="/order/list" className="nav-link-dropdown">
            Órdenes ▼
          </Link>
          <div className="dropdown-menu">
            <Link to="/order/list" className="dropdown-item">Listado Órdenes</Link>
            <Link to="/orders/new" className="dropdown-item">Nueva Orden</Link>
          </div>
        </div>

        <Link to={promotionsPath}>Promociones</Link>
        <Link to="/rolesPermissions">Roles y Permisos</Link>
        <Link to="/raffles/list">Sorteos</Link>

        <LoggedUserMenu />
      </div>
    </nav>
  );
};

export default NavbarServicios;
