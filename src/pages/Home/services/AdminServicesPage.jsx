import React, { useEffect, useState } from "react";
import "./AdminServices.css";

const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    estimatedCost: "",
    estimatedDuration: "",
    imageUrl: ""
  });

  // Cargar servicios al inicio
  useEffect(() => {
    fetch("http://localhost:8080/api/services")
      .then((res) => res.json())
      .then(setServices);
  }, []);

  // Crear servicio
  const handleCreate = () => {
    fetch("http://localhost:8080/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then((res) => res.json())
      .then((newService) => {
        setServices([...services, newService]);
        setForm({ name: "", description: "", estimatedCost: "", estimatedDuration: "", imageUrl: "" });
      });
  };

  // Eliminar servicio
 const handleDelete = (id) => {
  fetch(`http://localhost:8080/api/services/${id}`, {
    method: "DELETE"
  })
    .then((res) => {
      if (res.ok) {
        setServices(services.filter((s) => s.id !== id));
      } else {
        console.error("Error al eliminar el servicio");
      }
    })
    .catch((err) => console.error("Fallo de red:", err));
};


  // Editar servicio
  const handleEdit = (id) => {
    const updated = services.find((s) => s.id === id);
    if (!updated) return;
    const updatedValues = prompt("Edit JSON:", JSON.stringify(updated));
    if (updatedValues) {
      fetch(`http://localhost:8080/api/services/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: updatedValues
      })
        .then((res) => res.json())
        .then((updatedService) => {
          setServices(
            services.map((s) => (s.id === id ? updatedService : s))
          );
        });
    }
  };

  return (
    <div className="admin-container">
      <h1>ADMINISTRAR SERVICIOS</h1>
      <div className="admin-form">
        {["name", "description", "estimatedCost", "estimatedDuration", "imageUrl"].map((field) => (
          <input
            key={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          />
        ))}
        <button onClick={handleCreate}>CREAR</button>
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
              <td>{s.name}</td>
              <td>{s.description}</td>
              <td>₡{parseInt(s.estimatedCost).toLocaleString()}</td>
              <td>{s.estimatedDuration}</td>
              <td>
                <img src={s.imageUrl} alt={s.name} width="40" height="40" />
              </td>
              <td>
                <button onClick={() => handleEdit(s.id)}>EDITAR</button>
                <button onClick={() => handleDelete(s.id)}>ELIMINAR</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminServicesPage;
