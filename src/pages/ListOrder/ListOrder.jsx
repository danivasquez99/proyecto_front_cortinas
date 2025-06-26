import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import { getAllOrders, deleteOrder } from '../../services/orderService';
import { formatCRC } from '../../utils/format';

const formatDate = (input) => {
  if (!input || typeof input !== 'string') return 'Fecha inválida';

  try {
    const date = new Date(input);
    if (isNaN(date.getTime())) {
      console.warn('Fecha inválida detectada:', input);
      return 'Fecha inválida';
    }

    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (e) {
    console.error('Error al formatear la fecha:', input, e);
    return 'Fecha inválida';
  }
};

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
      console.log('Órdenes cargadas: ', data);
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
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredOrders(orders);
      setPage(0);
      return;
    }

    const filtered = orders.filter((o, idx) => {
      const rowNum = (idx + 1).toString();
      const status = o.status.toLowerCase();
      const date = formatDate(o.createdAt || o.orderDate).toLowerCase();
      const total = o.total.toFixed(2);

      return (
        rowNum.includes(term) ||
        status.includes(term) ||
        date.includes(term) ||
        total.includes(term)
      );
    });

    setFilteredOrders(filtered);
    setPage(0);
  };

  const handleDelete = async (idOrder) => {
    try {
      await deleteOrder(idOrder);
      await loadOrders();
    } catch (error) {
      console.error('Error eliminando la orden:', error);
    }
  };

  const pagedOrders = filteredOrders.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage
  );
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
              placeholder="Buscar por #, Estado, Fecha o Total…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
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
                <th>Fecha</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pagedOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center">
                    No se encontraron órdenes
                  </td>
                </tr>
              ) : (
                pagedOrders.map((order, idx) => (
                  <tr key={`${page}-${idx}`}>
                    <td>{page * itemsPerPage + idx + 1}</td>
                    <td>{order.status}</td>
                    <td>{formatDate(order.createdAt || order.orderDate)}</td>
                    <td>{formatCRC(order.total)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        onClick={() => navigate(`/orders/edit/${order.idOrder}`)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(order.idOrder)}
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
            <button
              className="btn btn-outline-primary"
              onClick={() => setPage(page - 1)}
            >
              &larr; Anterior
            </button>
          ) : (
            <div />
          )}
          <span>
            Página {page + 1} de{' '}
            {Math.max(1, Math.ceil(filteredOrders.length / itemsPerPage))}
          </span>
          {hasNext ? (
            <button
              className="btn btn-outline-primary"
              onClick={() => setPage(page + 1)}
            >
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
