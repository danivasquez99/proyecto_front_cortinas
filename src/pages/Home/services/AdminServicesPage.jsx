import React, { useEffect, useState } from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios"; // ✅ Asegurate que la ruta sea correcta
import "./AdminServices.css";

const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    estimatedCost: "",
    estimatedDuration: "",
    imageUrl: "",
  });
  const [editId, setEditId] = useState(null);
  const [editService, setEditService] = useState({});

  const fetchServices = async () => {
    const response = await fetch("http://localhost:8080/api/services");
    const data = await response.json();
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = async () => {
    await fetch("http://localhost:8080/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newService),
    });
    setNewService({
      name: "",
      description: "",
      estimatedCost: "",
      estimatedDuration: "",
      imageUrl: "",
    });
    fetchServices();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/api/services/${id}`, {
      method: "DELETE",
    });
    fetchServices();
  };

  const handleEdit = (service) => {
    setEditId(service.id);
    setEditService({ ...service });
  };

  const handleSaveEdit = async () => {
    await fetch(`http://localhost:8080/api/services/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editService),
    });
    setEditId(null);
    fetchServices();
  };

  return (
    <>
      <NavbarServicios />
      <div className="admin-container">
        <h2 className="admin-title">Administrar Servicios</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Nombre"
            value={newService.name}
            onChange={(e) =>
              setNewService({ ...newService, name: e.target.value })
            }
          />
          <textarea
            placeholder="Descripción"
            value={newService.description}
            onChange={(e) =>
              setNewService({ ...newService, description: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Costo estimado"
            value={newService.estimatedCost}
            onChange={(e) =>
              setNewService({ ...newService, estimatedCost: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Duración estimada"
            value={newService.estimatedDuration}
            onChange={(e) =>
              setNewService({
                ...newService,
                estimatedDuration: e.target.value,
              })
            }
          />
          <input
            type="text"
            placeholder="URL imagen"
            value={newService.imageUrl}
            onChange={(e) =>
              setNewService({ ...newService, imageUrl: e.target.value })
            }
          />
          <button className="admin-btn" onClick={handleCreate}>
            Crear
          </button>
        </div>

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
            {services.map((s) => (
              <tr key={s.id}>
                <td>
                  {editId === s.id ? (
                    <input
                      value={editService.name}
                      onChange={(e) =>
                        setEditService({
                          ...editService,
                          name: e.target.value,
                        })
                      }
                    />
                  ) : (
                    s.name
                  )}
                </td>
                <td>
                  {editId === s.id ? (
                    <textarea
                      value={editService.description}
                      onChange={(e) =>
                        setEditService({
                          ...editService,
                          description: e.target.value,
                        })
                      }
                    />
                  ) : (
                    s.description
                  )}
                </td>
                <td>
                  {editId === s.id ? (
                    <input
                      type="number"
                      value={editService.estimatedCost}
                      onChange={(e) =>
                        setEditService({
                          ...editService,
                          estimatedCost: e.target.value,
                        })
                      }
                    />
                  ) : (
                    `₡${Number(s.estimatedCost).toLocaleString()}`
                  )}
                </td>
                <td>
                  {editId === s.id ? (
                    <input
                      type="text"
                      value={editService.estimatedDuration}
                      onChange={(e) =>
                        setEditService({
                          ...editService,
                          estimatedDuration: e.target.value,
                        })
                      }
                    />
                  ) : (
                    s.estimatedDuration
                  )}
                </td>
                <td>
                  <img src={s.imageUrl} alt={s.name} width="40" />
                </td>
                <td>
                  {editId === s.id ? (
                    <button className="admin-btn" onClick={handleSaveEdit}>
                      Guardar
                    </button>
                  ) : (
                    <button
                      className="admin-btn"
                      onClick={() => handleEdit(s)}
                    >
                      Editar
                    </button>
                  )}
                  <button
                    className="admin-btn delete"
                    onClick={() => handleDelete(s.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminServicesPage;
