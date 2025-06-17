import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import { fetchQuotations, deleteQuotation, createQuotation, updateQuotation } from './quotationService';
import { fetchUsers } from './userService';  // Nuevo servicio para obtener usuarios

const QuotationActivePage = () => {
  const [quotations, setQuotations] = useState([]);
  const [users, setUsers] = useState([]);  // Estado para los usuarios
  const [showModal, setShowModal] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState(null);
  const [newQuotation, setNewQuotation] = useState({
    description: '',
    status: 'activa',
    estimatedTotal: 0,
    userId: '', // Usuario seleccionado
  });

  const navigate = useNavigate();

  const loadQuotations = async () => {
    const result = await fetchQuotations();
    setQuotations(result);
  };

  const loadUsers = async () => {
    const result = await fetchUsers();  // Obtenemos los usuarios
    setUsers(result);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta cotización?")) {
      await deleteQuotation(id);
      loadQuotations();
    }
  };

  const handleOpenCreate = () => {
    setEditingQuotation(null);
    setNewQuotation({
      description: '',
      status: 'activa',
      estimatedTotal: 0,
      userId: '', // Selección de usuario vacía al crear
    });
    setShowModal(true);
  };

  const handleOpenEdit = (quotation) => {
    setEditingQuotation(quotation);
    setNewQuotation({
      description: quotation.description,
      status: quotation.status,
      estimatedTotal: quotation.estimatedTotal,
      userId: quotation.userId,  // Mantener el userId para editar
    });
    setShowModal(true);
  };

  const formatDate = (date) => {
    const newDate = new Date(date);
    const day = newDate.getDate().toString().padStart(2, '0');
    const month = (newDate.getMonth() + 1).toString().padStart(2, '0');
    const year = newDate.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleSubmit = async () => {
    if (!newQuotation.description || newQuotation.estimatedTotal <= 0 || !newQuotation.userId) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
      const payload = {
        description: newQuotation.description,
        status: newQuotation.status,
        estimatedTotal: newQuotation.estimatedTotal,
        userId: newQuotation.userId,  // Asociamos el userId a la cotización
      };

      if (editingQuotation) {
        await updateQuotation(editingQuotation.idQuotation, payload);
      } else {
        await createQuotation(payload); // Enviar solo los campos necesarios
      }

      handleCloseModal();
      loadQuotations();
    } catch (error) {
      alert("Error al guardar la cotización.");
    }
};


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

  useEffect(() => {
    loadQuotations();
    loadUsers();  // Cargamos los usuarios al cargar la página
  }, []);

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3">Administrar Cotizaciones Activas</h1>
          <button
            className="btn"
            style={{ backgroundColor: '#7C0000', color: 'white' }}
            onClick={handleOpenCreate}
          >
            + Crear Cotización
          </button>
        </div>

        <table className="table table-bordered">
          <thead style={{ backgroundColor: '#7C0000', color: 'white' }}>
            <tr>
              <th>#</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th>Total Aproximado</th>
              <th>Fecha de Creación</th>  {/* Columna de fecha */}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {quotations.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No hay cotizaciones activas.</td>
              </tr>
            ) : (
              quotations.map((quotation, idx) => (
                <tr key={quotation.idQuotation}>
                  <td>{idx + 1}</td>
                  <td>{quotation.description}</td>
                  <td>{quotation.status}</td>
                  <td>₡{quotation.estimatedTotal?.toFixed(2) ?? 'N/D'}</td>
                  <td>{formatDate(quotation.creationDate)}</td>  {/* Mostrar la fecha de creación */}
                  <td>
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => handleOpenEdit(quotation)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger me-2"
                      onClick={() => handleDelete(quotation.idQuotation)}
                    >
                      Eliminar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => alert("Comenzar orden")}
                    >
                      Comenzar Orden
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Modal */}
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
                      onChange={(e) => setNewQuotation({ ...newQuotation, description: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Total Aproximado</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newQuotation.estimatedTotal}
                      onChange={(e) => setNewQuotation({ ...newQuotation, estimatedTotal: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Estado</label>
                    <select
                      className="form-select"
                      value={newQuotation.status}
                      onChange={(e) => setNewQuotation({ ...newQuotation, status: e.target.value })}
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
                      onChange={(e) => setNewQuotation({ ...newQuotation, userId: e.target.value })}
                    >
                      <option value="">Seleccione un Usuario</option>
                      {users.map((user) => (
                        <option key={user.idUser} value={user.idUser}>
                          {user.name}  {/* Mostrar nombre del usuario */}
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
      </div>
    </DefaultLayout>
  );
};

export default QuotationActivePage;
