// src/components/UserMenu/UserMenu.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getUser, isLoggedIn, logout } from '../../../services/AuthenticationService';
import './style.css';
import Swal from 'sweetalert2';

const LoggedUserMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(getUser());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getUser());
  }, [location.pathname]);

  const toggleMenu = () => {
    // aqui se refresca los datos desde localStorage, por si se cambia la foto de perfil
    setUser(getUser());
    setMenuOpen(!menuOpen);
  };

  if (!isLoggedIn()) {
    return (
      <button className="login-button" onClick={() => navigate('/login')}>
        Iniciar sesión
      </button>
    );
  }

  return (
    <div className="user-avatar-container">
      <div className="avatar-circle" onClick={toggleMenu}>
        {user?.urlProfilePicture ? (
          <img
            src={user.urlProfilePicture}
            alt="Perfil"
            className="avatar-img"
          />
        ) : (
          <span className="avatar-placeholder">
            {user?.name?.charAt(0).toUpperCase() || "?"}
          </span>
        )}
      </div>

      {menuOpen && (
        <div className="avatar-dropdown">
          <button
            onClick={() => {
              navigate(`/users/edit/${user.id}`);
              setMenuOpen(false);
            }}
          >
            Editar perfil
          </button>

          {user?.role === 'admin' && (
            <button
              onClick={() => {
                navigate('/users/list');
                setMenuOpen(false);
              }}
            >
              Usuarios
            </button>
          )}
          <button

            onClick={async () => {
              const result = await Swal.fire({
                title: '¿Deseas cerrar sesión?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, cerrar sesión',
                cancelButtonText: 'Cancelar',
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
              });

              if (result.isConfirmed) {
                logout();
                setMenuOpen(false);
                navigate('/');
                await Swal.fire('¡Sesión cerrada!', 'Has cerrado sesión correctamente', 'success');
                window.location.reload();
              }
            }}

          >
            Cerrar sesión
          </button>
        </div>
      )
      }
    </div >
  );
};

export default LoggedUserMenu;
