import React, { useState } from 'react';
import axiosInstance from '../../services/Axios_Instance';
import Swal from 'sweetalert2';
import validator from 'validator';
import Input from '../../components/atoms/InputUser/Input';
import Button from '../../components/atoms/ButtonUser/Button';

import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '', form: '' });

    const validateForm = () => {
        let formErrors = {};
        let isValid = true;

        if (!email) {
            formErrors.email = 'Email is required';
            isValid = false;
        } else if (!validator.isEmail(email)) {
            formErrors.email = 'Enter a valid email';
            isValid = false;
        }

        if (!password) {
            formErrors.password = 'Password is required';
            isValid = false;
        } else if (password.length < 6) {
            formErrors.password = 'Password should be at least 6 characters';
            isValid = false;
        }

        setErrors(formErrors);
        return isValid;
    };

    const handleLogin = async (event) => {
        event.preventDefault();
        setErrors({ email: '', password: '', form: '' });

        if (!validateForm()) return;

        try {
            const response = await axiosInstance.post('/users/login', {
                emailAddress: email,
                password: password,
            });
            // jwt, 
            const { user } = response.data;

            // Mostrar el usuario por consola
            console.log("Usuario logueado:", user);

            // También podrías almacenarlo localmente
            localStorage.setItem('user', JSON.stringify(user));

            //localStorage.setItem('token', jwt);
            Swal.fire({
                icon: 'success',
                title: 'Login successful!',
                text: 'You have logged in successfully.',
                confirmButtonColor: '#7066e0',
            });
            //console.log(localStorage.getItem('token'));

            window.location.href = '/';
        } catch (error) {
            setErrors((prev) => ({ ...prev, form: 'Incorrect email or password' }));
            Swal.fire({
                icon: 'error',
                title: 'Login failed',
                text: 'Incorrect email or password',
                confirmButtonColor: '#d33',
            });
        }
    };

    return (
        <div id="login-screen" class="screen">
            <h2>Login</h2>
            <div id="login-form">
                <Input type="text" placeholder="Username" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <Button variant="dark" text="Login" icon="" onClick={handleLogin} />
                <p>Don't have an account? <a href="/add-user" id="signup-link">Sign Up</a></p>
            </div>
        </div>
    );
};

export default Login;
