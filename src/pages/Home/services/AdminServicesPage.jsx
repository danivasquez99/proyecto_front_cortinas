import React, { useEffect, useState, useCallback } from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import TableDefinitive from "../../../components/organisms/TableDefinitive/TableDefinitive";
import { useNotification } from '../../../components/organisms/NotificationDefinitive/NotificationDefinitive';
import "./AdminServices.css";
import { formatCRC } from '../../../utils/format';


const AdminServicesPage = () => {
  const { showNotification } = useNotification();

  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    estimatedCost: "",
    estimatedDuration: "",
    imageUrl: "",
  });

  const fetchServices = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:8080/api/services");
      const data = await response.json();
      setServices(data);
      setFilteredServices(data);
      
    } catch (error) {
      console.error("Error fetching services:", error);
      showNotification("Error cargando servicios", "error");
    }
  }, [showNotification]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleSearch = () => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredServices(services);
      setPage(0);
      return;
    }
    const filtered = services.filter(s =>
      s.name.toLowerCase().includes(term) ||
      (s.description && s.description.toLowerCase().includes(term)) ||
      s.estimatedCost.toString().includes(term)
    );
    setFilteredServices(filtered);
    setPage(0);
  };

  const pagedServices = filteredServices.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < filteredServices.length;

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este servicio?")) {
      try {
        await fetch(`http://localhost:8080/api/services/${id}`, { method: "DELETE" });
        await fetchServices();
        showNotification("Servicio eliminado correctamente", "success");
      } catch (error) {
        console.error("Error deleting service:", error);
        showNotification("Error al eliminar servicio", "error");
      }
    }
  };

  const handleOpenCreate = () => {
    setEditingService(null);
    setNewService({ name: "", description: "", estimatedCost: "", estimatedDuration: "", imageUrl: "" });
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

  const formatDuration = (value) => {
    if (/^\d+$/.test(value)) {
      return `00:${value.padStart(2, '0')}:00`;
    }
    return value;
  };

  const handleSubmit = async () => {
    if (!newService.name || !newService.description || !newService.estimatedCost || !newService.estimatedDuration) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
      const payload = {
        ...newService,
        estimatedCost: parseFloat(newService.estimatedCost),
        estimatedDuration: formatDuration(newService.estimatedDuration),
      };

      const response = await fetch(
        editingService
          ? `http://localhost:8080/api/services/${editingService.id}`
          : "http://localhost:8080/api/services",
        {
          method: editingService ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Error en la respuesta del servidor");

      setShowModal(false);
      await fetchServices();
      showNotification(
        editingService ? "Servicio actualizado correctamente" : "Servicio creado correctamente",
        "success"
      );
    } catch (error) {
      console.error("Error al guardar el servicio:", error);
      showNotification("Error al guardar el servicio", "error");
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
    setNewService({ name: "", description: "", estimatedCost: "", estimatedDuration: "", imageUrl: "" });
  };

  return (
    <>
      <NavbarServicios />
      <TableDefinitive
        title="Administrar Servicios"
        columns={[
          { header: "Nombre", accessor: "name" },
          { header: "Descripción", accessor: "description" },
          { header: "Costo", accessor: s => formatCRC(s.estimatedCost) },
          { header: "Imagen", accessor: s => <img src={s.imageUrl} alt={s.name} width="50" /> }
        ]}
        data={pagedServices}
        actions={[
          { label: "Editar", onClick: handleOpenEdit, className: "btn-outline-secondary" },
          { label: "Eliminar", onClick: s => handleDelete(s.id), className: "btn-outline-danger" }
        ]}
        onAdd={handleOpenCreate}
        searchConfig={{
          value: searchTerm,
          onChange: setSearchTerm,
          onSearch: handleSearch,
          placeholder: 'Buscar por nombre, descripción o costo…'
        }}
        paginationConfig={{
          currentPage: page,
          totalPages: Math.ceil(filteredServices.length / itemsPerPage),
          hasPrev,
          hasNext,
          onPrev: () => setPage(page - 1),
          onNext: () => setPage(page + 1)
        }}
      />

      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1050 }}>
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
                  <input type="text" className="form-control" value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label>Descripción</label>
                  <textarea className="form-control" value={newService.description} onChange={(e) => setNewService({ ...newService, description: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label>Costo Estimado</label>
                  <input type="number" className="form-control" value={newService.estimatedCost} onChange={(e) => setNewService({ ...newService, estimatedCost: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label>Duración Estimada</label>
                  <input type="text" className="form-control" value={newService.estimatedDuration} onChange={(e) => setNewService({ ...newService, estimatedDuration: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label>URL Imagen</label>
                  <input type="text" className="form-control" value={newService.imageUrl} onChange={(e) => setNewService({ ...newService, imageUrl: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleCloseModal}>Cancelar</button>
                <button className="btn" style={{ backgroundColor: '#7C0000', color: 'white' }} onClick={handleSubmit}>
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
