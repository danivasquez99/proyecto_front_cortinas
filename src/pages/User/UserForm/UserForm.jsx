import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { addUserService, updateUserService, getUserByIdService } from "../../../services/User_Services.ts";
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from '../../../components/atoms/ButtonUser/Button';

const UserForm = () => {
    const { register, handleSubmit, watch, setValue, formState: { errors }, reset } = useForm({
        defaultValues: {
            name: '',
            birthdate: '',
            email: '',
            password: '',
            confirmPassword: '',
            urlProfilePicture: null,
        }
    });

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            // Cargar los datos del usuario
            getUserByIdService(parseInt(id)).then(response => {
                const user = response;
                setValue('name', user.name);
                setValue('email', user.email);
                setValue('birthdate', user.birthdate);
                setValue('password', '');
                setValue('urlProfilePicture', user.urlProfilePicture);

            }).catch(error => {
                console.error('Error fetching user:', error);
                Swal.fire('Error', 'Error cargando los datos del usuario.', 'error');
            });
        }
    }, [id, setValue]);

    const onSubmit = async (data) => {
        try {
            const user = {
                name: data.name,
                birthdate: data.birthdate,
                email: data.email,
                password: data.password,
                urlProfilePicture: data.urlProfilePicture && data.urlProfilePicture.length > 0 ? data.urlProfilePicture[0].name : null,
                permissions: []
            };

            if (id) {
                await updateUserService(parseInt(id), user);
            } else {
                await addUserService(user);
            }

            reset();
            navigate('/list-users');
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverError = error.response?.data;
                if (error.response?.status === 400 && serverError.includes('User already exists')) {
                    Swal.fire('Error', `El usuario con correo ${data.email} ya existe.`, 'error');
                } else {
                    Swal.fire('Error', serverError || 'Hubo un error al guardar el usuario: Bad Request', 'error');
                }
            } else {
                Swal.fire('Error', 'Hubo un error al guardar el usuario', 'error');
            }
            console.error('Error guardando usuario:', error);
        }
    };

    const validateImage = (files) => {
        if (!files || files.length === 0) return true;
        const file = files[0];
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
        const fileExtension = file.name.split('.').pop()?.toLowerCase();

        if (!allowedTypes.includes(file.type) || !allowedExtensions.includes(fileExtension || '')) {
            return 'Solo se permiten archivos de imagen (jpg, jpeg, png, gif)';
        }

        return true;
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 py-6 sm:py-12">
            <div className="relative py-3 w-full max-w-xl sm:mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-green-300 to-green-600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-lg"></div>
                <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-lg sm:p-20">
                    <h1 className="text-2xl font-bold text-center">{id ? 'Actualizar Usuario' : 'Agregar Usuario'}</h1>
                    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                                <input
                                    id="name"
                                    type="text"
                                    {...register('name', {
                                        required: 'Nombre completo es requerido',
                                        maxLength: { value: 50, message: 'Nombre no debe ser mayor a 50 caracteres' },
                                        minLength: { value: 2, message: 'Nombre debe ser mayor a 2 caracteres' },
                                    })}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm`}
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="birthdate" className="block text-sm font-medium text-gray-700">Fecha de nacimiento:</label>
                                <input
                                    id="birthdate"
                                    type="date"
                                    {...register('birthdate', {
                                        required: 'La fecha de nacimiento es requerida'
                                    })}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.birthdate ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm`}
                                />
                                {errors.birthdate && <p className="mt-1 text-sm text-red-600">{errors.birthdate.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                                <input
                                    id="email"
                                    type="email"
                                    {...register('email', {
                                        required: 'Correo es requerido',
                                        pattern: {
                                            value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                                            message: 'Correo no válido',
                                        },
                                    })}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm`}
                                />
                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
                                <input
                                    id="password"
                                    type="password"
                                    {...register('password', {
                                        required: id ? false : 'Contraseña es requerida',
                                        minLength: { value: 6, message: 'Contraseña debe ser mayor a 6 caracteres' },
                                    })}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm`}
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirmar Contraseña</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    {...register('confirmPassword', {
                                        required: id ? false : 'Confirmar contraseña es requerida',
                                        minLength: { value: 6, message: 'Confirmar contraseña debe ser mayor a 6 caracteres' },
                                        validate: value => value === watch('password') || 'Las contraseñas no coinciden',
                                    })}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm`}
                                />
                                {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="urlProfilePicture" className="block text-sm font-medium text-gray-700">Seleccionar archivo</label>
                            <input
                                id="urlProfilePicture"
                                type="file"
                                accept="image/*"
                                {...register('urlProfilePicture', { validate: validateImage })}
                                className={`mt-1 block w-full text-sm ${errors.urlProfilePicture ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                            />
                            {errors.urlProfilePicture && <p className="mt-1 text-sm text-red-600">{errors.urlProfilePicture.message}</p>}
                        </div>

                        <div>
                            <Button
                                variant='dark'
                                text={id ? 'Actualizar' : 'Enviar'}
                            />
                                

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserForm;
