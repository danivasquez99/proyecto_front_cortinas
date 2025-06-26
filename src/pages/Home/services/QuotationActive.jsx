import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import TableDefinitive from '../../../components/organisms/TableDefinitive/TableDefinitive';
import { useNotification } from '../../../components/organisms/NotificationDefinitive/NotificationDefinitive';
import {
  fetchQuotations,
  deleteQuotation,
  createQuotation,
  updateQuotation
} from './quotationService';
import { fetchUsers } from '../../../services/UserService';
import { createOrder } from '../../../services/orderService'; // jQuery + Lumina
import { formatCRC } from '../../../utils/format';

const QuotationActivePage = () => {
  const { showNotification } = useNotification();

  // Estados
  const [quotations, setQuotations] = useState([]);
  const [filteredQuotations, setFilteredQuotations] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;

  const [showModal, setShowModal] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState(null);
  const [newQuotation, setNewQuotation] = useState({
    description: '',
    status: 'activa',
    estimatedTotal: 0,
    userId: '',
  });

  // Función auxiliar para mostrar "Nombre (correo)"
  const getUserDisplayById = (id) => {
    const user = users.find((u) => u.idUser === id);
    return user ? `${user.name} (${user.email})` : 'Desconocido';
  };

  // Función para comenzar orden
  const handleStartOrder = async (quotation) => {
    try {
      const order = {
        status: 'pendiente',
        orderDate: new Date(),
        estimatedDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        total: quotation.estimatedTotal
      };

      await createOrder(order);
      await deleteQuotation(quotation.idQuotation);

      showNotification("Orden creada y cotización eliminada", "success");
      await loadQuotations();
    } catch (error) {
      console.error("Error al comenzar orden:", error);
      showNotification("No se pudo comenzar la orden", "error");
    }
  };

  const navigate = useNavigate();

  // Carga cotizaciones
  const loadQuotations = async () => {
    try {
      const result = await fetchQuotations();
      setQuotations(result);
      setFilteredQuotations(result);
    } catch (error) {
      console.error("Error al cargar cotizaciones:", error);
      showNotification("Error al cargar cotizaciones", "error");
    }
  };

  // Carga usuarios
  const loadUsers = async () => {
    try {
      const result = await fetchUsers();
      setUsers(result);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
      showNotification("Error al cargar usuarios", "error");
    }
  };

  // Buscador
  const handleSearch = () => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredQuotations(quotations);
      setPage(0);
      return;
    }
    const filtered = quotations.filter(q =>
      q.description?.toLowerCase().includes(term) ||
      q.status?.toLowerCase().includes(term) ||
      q.estimatedTotal.toString().includes(term)
    );
    setFilteredQuotations(filtered);
    setPage(0);
  };

  // Paginación
  const pagedQuotations = filteredQuotations.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < filteredQuotations.length;

  // Eliminar cotización
  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta cotización?")) {
      try {
        await deleteQuotation(id);
        await loadQuotations();
        showNotification("Cotización eliminada correctamente", "success");
      } catch (error) {
        console.error("Error al eliminar cotización:", error);
        showNotification("Error al eliminar la cotización", "error");
      }
    }
  };

  // Apertura de modal para crear
  const handleOpenCreate = () => {
    setEditingQuotation(null);
    setNewQuotation({
      description: '',
      status: 'activa',
      estimatedTotal: 0,
      userId: '',
    });
    setShowModal(true);
  };

  // Apertura de modal para editar
  const handleOpenEdit = (quotation) => {
    setEditingQuotation(quotation);
    setNewQuotation({
      description: quotation.description,
      status: quotation.status,
      estimatedTotal: quotation.estimatedTotal,
      userId: quotation.userId,
    });
    setShowModal(true);
  };

  // Formatear fecha
  const formatDate = (date) => {
    const d = new Date(date);
    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Guardar cotización
  const handleSubmit = async () => {
    if (!newQuotation.description || newQuotation.estimatedTotal <= 0 || !newQuotation.userId) {
      showNotification("Por favor, completa todos los campos.", "error");
      return;
    }
    try {
      const payload = {
        description: newQuotation.description,
        status: newQuotation.status,
        estimatedTotal: parseFloat(newQuotation.estimatedTotal),
        userId: newQuotation.userId,
      };
      if (editingQuotation) {
        await updateQuotation(editingQuotation.idQuotation, payload);
        showNotification("Cotización actualizada correctamente", "success");
      } else {
        await createQuotation(payload);
        showNotification("Cotización creada correctamente", "success");
      }
      handleCloseModal();
      await loadQuotations();
    } catch (error) {
      console.error("Error al guardar la cotización:", error);
      showNotification("Error al guardar la cotización", "error");
    }
  };

  // Cerrar modal
  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuotation(null);
    setNewQuotation({
      description: '',
      status: 'activa',
      estimatedTotal: 0,
      userId: '',
    });
  };

  // Al montar, carga datos
  useEffect(() => {
    loadQuotations();
    loadUsers();
  }, []);

  return (
    <DefaultLayout>
      <TableDefinitive
        title="Administrar Cotizaciones Activas"
        columns={[
          { header: '#', accessor: (_, i) => page * itemsPerPage + i + 1 },
          { header: 'Descripción', accessor: 'description' },
          { header: 'Estado', accessor: 'status' },
          { header: 'Usuario', accessor: (q) => getUserDisplayById(q.userId) },
          {
            header: 'Total Aproximado',
            accessor: (q) => formatCRC(q.estimatedTotal)
          },
          {
            header: 'Fecha de Creación',
            accessor: (q) => formatDate(q.creationDate)
          }
        ]}
        data={pagedQuotations}
        actions={[
          {
            label: 'Editar',
            onClick: handleOpenEdit,
            className: 'btn-outline-secondary'
          },
          {
            label: 'Eliminar',
            onClick: (q) => handleDelete(q.idQuotation),
            className: 'btn-outline-danger'
          },
          {
            label: 'Comenzar Orden',
            onClick: (q) => handleStartOrder(q),
            className: 'btn-outline-primary'
          }
        ]}
        onAdd={handleOpenCreate}
        searchConfig={{
          value: searchTerm,
          onChange: setSearchTerm,
          onSearch: handleSearch,
          placeholder: 'Buscar por descripción, estado o total...'
        }}
        paginationConfig={{
          currentPage: page,
          totalPages: Math.ceil(filteredQuotations.length / itemsPerPage),
          hasPrev,
          hasNext,
          onPrev: () => setPage(page - 1),
          onNext: () => setPage(page + 1)
        }}
      />

      {showModal && (
        <div
          className="modal d-block"
          style={{
            backgroundColor: 'rgba(0,0,0,0.5)',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 1050,
          }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#7C0000', color: 'white' }}>
                <h5 className="modal-title">
                  {editingQuotation ? "Editar Cotización" : "Crear Nueva Cotización"}
                </h5>
                <button type="button" className="btn-close" onClick={handleCloseModal} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label>Descripción</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newQuotation.description}
                    onChange={(e) =>
                      setNewQuotation({ ...newQuotation, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Total Aproximado</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newQuotation.estimatedTotal}
                    onChange={(e) =>
                      setNewQuotation({ ...newQuotation, estimatedTotal: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Estado</label>
                  <select
                    className="form-select"
                    value={newQuotation.status}
                    onChange={(e) =>
                      setNewQuotation({ ...newQuotation, status: e.target.value })
                    }
                  >
                    <option value="activa">Activa</option>
                    <option value="finalizada">Finalizada</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label>Seleccionar Usuario</label>
                  <select
                    className="form-select"
                    value={newQuotation.userId}
                    onChange={(e) =>
                      setNewQuotation({ ...newQuotation, userId: e.target.value })
                    }
                  >
                    <option value="">Seleccione un Usuario</option>
                    {users.map((user) => (
                      <option key={user.idUser} value={user.idUser}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button
                  className="btn"
                  style={{ backgroundColor: '#7C0000', color: 'white' }}
                  onClick={handleSubmit}
                >
                  {editingQuotation ? "Actualizar Cotización" : "Crear Cotización"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DefaultLayout>
  );
};

export default QuotationActivePage;
