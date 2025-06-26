import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import {
  fetchMaterials,
  deleteMaterial,
  createMaterial,
  updateMaterial,
} from './materialService';

const MaterialsAdminPage = () => {
  const [materials, setMaterials] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    description: '',
    pricePerM2: '',
    colors: [],
    colorPicker: '#000000',
  });

  const navigate = useNavigate();

  const loadMaterials = async () => {
    const result = await fetchMaterials();
    setMaterials(result);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este material?")) {
      await deleteMaterial(id);
      loadMaterials();
    }
  };

  const handleOpenCreate = () => {
    setEditingMaterial(null);
    setNewMaterial({
      name: '',
      description: '',
      pricePerM2: '',
      colors: [],
      colorPicker: '#000000',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (material) => {
    setEditingMaterial(material);
    setNewMaterial({
      name: material.name,
      description: material.description,
      pricePerM2: material.pricePerM2,
      colors: JSON.parse(material.colors || '[]'),
      colorPicker: '#000000',
    });
    setShowModal(true);
  };

  const handleAddColor = () => {
    setNewMaterial((prev) => ({
      ...prev,
      colors: [...prev.colors, prev.colorPicker],
      colorPicker: '#000000',
    }));
  };

  const handleSubmit = async () => {
    if (!newMaterial.name || !newMaterial.description || !newMaterial.pricePerM2) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
      const payload = {
        name: newMaterial.name,
        description: newMaterial.description,
        pricePerM2: parseFloat(newMaterial.pricePerM2),
        colors: JSON.stringify(newMaterial.colors),
      };

      if (editingMaterial) {
        await updateMaterial(editingMaterial.id, payload);
      } else {
        await createMaterial(payload);
      }

      handleCloseModal();
      loadMaterials();
    } catch (error) {
      alert("Error al guardar el material.");
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingMaterial(null);
    setNewMaterial({
      name: '',
      description: '',
      pricePerM2: '',
      colors: [],
      colorPicker: '#000000',
    });
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3">Administrar Materia Prima</h1>
          <button
            className="btn"
            style={{ backgroundColor: '#7C0000', color: 'white' }}
            onClick={handleOpenCreate}
          >
            + Agregar Material
          </button>
        </div>

        <table className="table table-bordered">
          <thead style={{ backgroundColor: '#7C0000', color: 'white' }}>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio x m²</th>
              <th>Colores</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {materials.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No hay materiales registrados.</td>
              </tr>
            ) : (
              materials.map((mat, idx) => (
                <tr key={mat.id}>
                  <td>{idx + 1}</td>
                  <td>{mat.name}</td>
                  <td>{mat.description}</td>
                  <td>₡{mat.pricePerM2?.toFixed(2) ?? 'N/D'}</td>
                  <td>
                    <div className="d-flex flex-wrap gap-1">
                      {JSON.parse(mat.colors || "[]").map((color, i) => (
                        <div
                          key={i}
                          style={{
                            backgroundColor: color,
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            border: '1px solid #000',
                          }}
                          title={color}
                        />
                      ))}
                    </div>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => handleOpenEdit(mat)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(mat.id)}
                    >
                      Eliminar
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
                    {editingMaterial ? "Editar material" : "Agregar nuevo material"}
                  </h5>
                  <button type="button" className="btn-close" onClick={handleCloseModal} />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label>Nombre</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newMaterial.name}
                      onChange={(e) => setNewMaterial({ ...newMaterial, name: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Descripción</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={newMaterial.description}
                      onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Precio por m²</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newMaterial.pricePerM2}
                      onChange={(e) => setNewMaterial({ ...newMaterial, pricePerM2: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Colores</label>
                    <div className="d-flex align-items-center gap-2">
                      <input
                        type="color"
                        value={newMaterial.colorPicker}
                        onChange={(e) =>
                          setNewMaterial({ ...newMaterial, colorPicker: e.target.value })
                        }
                      />
                      <button type="button" className="btn btn-outline-dark" onClick={handleAddColor}>
                        Agregar color
                      </button>
                    </div>
                    <div className="d-flex gap-2 mt-2 flex-wrap">
                      {newMaterial.colors.map((c, i) => (
                        <div key={i} style={{
                          backgroundColor: c,
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: '1px solid black'
                        }} title={c} />
                      ))}
                    </div>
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
                    {editingMaterial ? "Actualizar Material" : "Guardar Material"}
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

export default MaterialsAdminPage;
