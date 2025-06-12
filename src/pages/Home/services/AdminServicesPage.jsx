import React, { useEffect, useState } from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import "./AdminServices.css";

const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    estimatedCost: "",
    estimatedDuration: "",
    imageUrl: "",
  });

  const fetchServices = async () => {
    const response = await fetch("http://localhost:8080/api/services");
    const data = await response.json();
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este servicio?")) {
      await fetch(`http://localhost:8080/api/services/${id}`, {
        method: "DELETE",
      });
      fetchServices();
    }
  };

  const handleOpenCreate = () => {
    setEditingService(null);
    setNewService({
      name: "",
      description: "",
      estimatedCost: "",
      estimatedDuration: "",
      imageUrl: "",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (service) => {
    setEditingService(service);
    setNewService({
      name: service.name,
      description: service.description,
      estimatedCost: service.estimatedCost,
      estimatedDuration: service.estimatedDuration,
      imageUrl: service.imageUrl,
    });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!newService.name || !newService.description || !newService.estimatedCost || !newService.estimatedDuration) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
      const payload = {
        name: newService.name,
        description: newService.description,
        estimatedCost: newService.estimatedCost,
        estimatedDuration: newService.estimatedDuration,
        imageUrl: newService.imageUrl,
      };

      if (editingService) {
        await fetch(`http://localhost:8080/api/services/${editingService.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("http://localhost:8080/api/services", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      setShowModal(false);
      fetchServices();
    } catch (error) {
      alert("Error al guardar el servicio.");
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
    setNewService({
      name: "",
      description: "",
      estimatedCost: "",
      estimatedDuration: "",
      imageUrl: "",
    });
  };

  return (
    <>
      <NavbarServicios />
      <div className="admin-container">
        <h2 className="admin-title">Administrar Servicios</h2>
        <button
          className="admin-btn"
          style={{ backgroundColor: '#7C0000', color: 'white' }}
          onClick={handleOpenCreate}
        >
          + Crear Servicio
        </button>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Costo</th>
              <th>Duración</th>
              <th>Imagen</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No hay servicios registrados.</td>
              </tr>
            ) : (
              services.map((service) => (
                <tr key={service.id}>
                  <td>{service.name}</td>
                  <td>{service.description}</td>
                  <td>₡{service.estimatedCost?.toFixed(2) ?? 'N/D'}</td>
                  <td>{service.estimatedDuration}</td>
                  <td><img src={service.imageUrl} alt={service.name} width="50" /></td>
                  <td>
                    <button
                      className="admin-btn"
                      onClick={() => handleOpenEdit(service)}
                    >
                      Editar
                    </button>
                    <button
                      className="admin-btn delete"
                      onClick={() => handleDelete(service.id)}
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

      {/* Modal para crear y editar */}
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
                  {editingService ? "Editar Servicio" : "Crear Nuevo Servicio"}
                </h5>
                <button type="button" className="btn-close" onClick={handleCloseModal} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label>Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newService.name}
                    onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label>Descripción</label>
                  <textarea
                    className="form-control"
                    value={newService.description}
                    onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label>Costo Estimado</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newService.estimatedCost}
                    onChange={(e) => setNewService({ ...newService, estimatedCost: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label>Duración Estimada</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newService.estimatedDuration}
                    onChange={(e) => setNewService({ ...newService, estimatedDuration: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label>URL Imagen</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newService.imageUrl}
                    onChange={(e) => setNewService({ ...newService, imageUrl: e.target.value })}
                  />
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
                  {editingService ? "Actualizar Servicio" : "Crear Servicio"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminServicesPage;
