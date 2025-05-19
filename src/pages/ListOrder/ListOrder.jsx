import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import { getAllOrders, deleteOrder } from '../../services/orderService';  // <-- import deleteOrder

const ListOrder = () => {
    const [orders, setOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [page, setPage] = useState(0);
    const itemsPerPage = 5;
    const navigate = useNavigate();

    const loadOrders = async () => {
        try {
            const data = await getAllOrders();
            setOrders(data);
            setFilteredOrders(data);
        } catch (error) {
            console.error('Error cargando órdenes:', error);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleSearch = () => {
        const filtered = orders.filter(o =>
            o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredOrders(filtered);
        setPage(0);
    };

    const handleDelete = async (id) => {
        try {
            await deleteOrder(id);
            // Luego recarga las órdenes
            await loadOrders();
        } catch (error) {
            console.error('Error eliminando la orden:', error);
        }
    };

    const pagedOrders = filteredOrders.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
    const hasPrev = page > 0;
    const hasNext = (page + 1) * itemsPerPage < filteredOrders.length;

    return (
        <DefaultLayout>
            <div className="container py-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <h1 className="h3 m-0">Lista de Órdenes</h1>

                    <div className="d-flex gap-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar por cliente..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="btn btn-secondary" onClick={handleSearch}>
                            Buscar
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary px-4"
                            style={{ minWidth: '200px' }}
                            onClick={() => navigate('/orders/new')}
                        >
                            <i className="bi bi-plus-lg me-2" />
                            Agregar Orden
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Estado</th>
                                <th>Fecha Creación</th>
                                <th>Total</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagedOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center">
                                        No se encontraron órdenes
                                    </td>
                                </tr>
                            ) : (
                                pagedOrders.map((order, idx) => (
                                    <tr key={`${page}-${idx}`}>
                                        <td>{page * itemsPerPage + idx + 1}</td>
                                        <td>{order.status}</td>
                                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td>${order.total.toFixed(2)}</td>
                                        <td>

                                            <button
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => navigate(`/orders/edit/${order.id}`)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="btn btn-sm btn-outline-danger me-2"
                                                onClick={() => handleDelete(order.id)}
                                            >
                                                Eliminar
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
                    ) : (
                        <div />
                    )}
                    <span>
                        Página {page + 1} de {Math.max(1, Math.ceil(filteredOrders.length / itemsPerPage))}
                    </span>
                    {hasNext ? (
                        <button className="btn btn-outline-primary" onClick={() => setPage(page + 1)}>
                            Siguiente &rarr;
                        </button>
                    ) : (
                        <div />
                    )}
                </div>
            </div>
        </DefaultLayout>
    );
};

export default ListOrder;
