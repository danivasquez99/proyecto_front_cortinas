// src/pages/Users/ListUsers.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { fetchUsers, deleteUser } from '../../../services/UserService';

const ListUsers = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredUsers, setFilteredUsers] = useState([]);
    const navigate = useNavigate();
    /*
        Valores para el manejo de la paginación
    */
    const [page, setPage] = useState(0);
    const itemsPerPage = 5;
    const hasPrev = page > 0;
    const hasNext = (page + 1) * itemsPerPage < filteredUsers.length;
    const pagedUsers = filteredUsers.slice(
        page * itemsPerPage,
        (page + 1) * itemsPerPage
    );

    const loadUsers = async () => {
        const result = await fetchUsers();
        setUsers(result);
        setFilteredUsers(result);
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleSearchUsers = () => {
        const filtered = users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredUsers(filtered);
        setPage(0);
    };

    const handleDelete = async (idUser) => {
        try {
            await deleteUser(idUser);
            await loadUsers();
        } catch (error) {
            console.error('Error eliminando el usuario:', error);
        }
    };

    return (
        <DefaultLayout>
            <div className="container py-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <h1 className="h3 m-0">Lista de Usuarios</h1>

                    <div className="d-flex gap-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar usuario..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="btn btn-secondary" onClick={handleSearchUsers}>
                            Buscar
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary px-4"
                            style={{ minWidth: '200px' }}
                            onClick={() => navigate('/users/create')}
                        >
                            <i className="bi bi-plus-lg me-2" />
                            Agregar Usuario
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Rol</th>
                                <th>Fecha de nacimiento</th>
                                <th>Fecha de registro</th>
                                <th>Imagen</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagedUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center">
                                        No se encontraron usuarios registrados
                                    </td>
                                </tr>
                            ) : (
                                pagedUsers.map((user, index) => (
                                    <tr key={`${page}-${index}`}>
                                        <td>{page * itemsPerPage + index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.role}</td>
                                        <td>{new Date(user.birthdate).toLocaleDateString('es-CR')}</td>
                                        <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString('es-CR') : 'N/A'}</td>
                                        <td>
                                            {user.urlProfilePicture ? (
                                                <img
                                                    src={`${user.urlProfilePicture}?v=${user.updatedAt || Date.now()}`}

                                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                                                />
                                            ) : (
                                                <span>Sin imagen</span>
                                            )}
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-outline-secondary me-2"
                                                onClick={() =>
                                                    navigate(`/users/edit/${user.idUser}`)
                                                }
                                            >
                                                <i className="fas fa-edit me-1"></i> Editar
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(user.idUser)}
                                            >
                                                <i className="fas fa-trash-alt me-1"></i> Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3">
                    {hasPrev ? (
                        <button className="btn btn-outline-primary" onClick={() => setPage(page - 1)}>
                            &larr; Anterior
                        </button>
                    ) : <div />}
                    <span>Página {page + 1} de {Math.ceil(filteredUsers.length / itemsPerPage)}</span>
                    {hasNext ? (
                        <button className="btn btn-outline-primary" onClick={() => setPage(page + 1)}>
                            Siguiente &rarr;
                        </button>
                    ) : <div />}
                </div>
            </div>
        </DefaultLayout>
    );
};

export default ListUsers;
