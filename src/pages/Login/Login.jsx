import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import DefaultLayout from '../../components/templates/DefaultLayout';
import { login } from '../../services/AuthenticationService';

// solo para comprobar la autenticacion
import { isLoggedIn, getUser } from '../../services/AuthenticationService';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const errs = {};
        if (!form.email) errs.email = 'El correo es obligatorio';
        if (!form.password) errs.password = 'La contraseña es obligatoria';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await login(form.email, form.password);

            // Guardar token y user info incluyendo urlProfilePicture
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({
                email: data.email,
                name: data.name,
                id: data.id,
                urlProfilePicture: data.urlProfilePicture || "",
                role: data.role
            }));

            Swal.fire('¡Bienvenido!', 'Has iniciado sesión correctamente', 'success');
            navigate('/');
        } catch (error) {
            Swal.fire('Error', 'Correo o contraseña incorrectos', 'error');
        }

        // solo para comprobar la autenticacion
        if (isLoggedIn()) {
            const user = getUser();
            console.log('Usuario logueado:', user);
        } else {
            console.log('No hay usuario logueado');
        }
    };


    return (
        <DefaultLayout>
            <div className="container login-page">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className="card shadow-sm mt-5">
                            <div className="card-header bg-danger text-white text-center">
                                <h3 className="mb-0">Iniciar sesión</h3>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleLogin}>
                                    <div className="mb-3">
                                        <label className="form-label">Correo electrónico</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="correo@ejemplo.com"
                                        />
                                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Contraseña</label>
                                        <input
                                            type="password"
                                            name="password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            value={form.password}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                        />
                                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-danger">Iniciar sesión</button>
                                    </div>

                                    <p className="mt-3 text-center">
                                        ¿No tienes una cuenta? <a href="/users/create">Regístrate aquí</a>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DefaultLayout>
    );
};

export default Login;
