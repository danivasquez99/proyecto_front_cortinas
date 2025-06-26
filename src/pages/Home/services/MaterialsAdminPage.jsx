import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import TableDefinitive from '../../../components/organisms/TableDefinitive/TableDefinitive';
import { useNotification } from '../../../components/organisms/NotificationDefinitive/NotificationDefinitive';
import {
  fetchMaterials,
  deleteMaterial,
  createMaterial,
  updateMaterial,
} from './materialService';
import { formatCRC } from '../../../utils/format';

const MaterialsAdminPage = () => {
  const { showNotification } = useNotification();

  const [materials, setMaterials] = useState([]);
  const [filteredMaterials, setFilteredMaterials] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;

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
    setFilteredMaterials(result);
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  const handleSearch = () => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredMaterials(materials);
      setPage(0);
      return;
    }

    const filtered = materials.filter((m) =>
      m.name.toLowerCase().includes(term) ||
      (m.description && m.description.toLowerCase().includes(term)) ||
      m.pricePerM2.toString().includes(term)
    );
    setFilteredMaterials(filtered);
    setPage(0);
  };

  const pagedMaterials = filteredMaterials.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < filteredMaterials.length;

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este material?")) {
      try {
        await deleteMaterial(id);
        await loadMaterials();
        showNotification("Material eliminado correctamente", "success");
      } catch (error) {
        showNotification("Error al eliminar el material", "error");
      }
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
      showNotification("Por favor, completa todos los campos.", "error");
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
        showNotification("Material actualizado correctamente", "success");
      } else {
        await createMaterial(payload);
        showNotification("Material creado correctamente", "success");
      }

      handleCloseModal();
      await loadMaterials();
    } catch (error) {
      showNotification("Error al guardar el material", "error");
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

  return (
    <DefaultLayout>
      <TableDefinitive
        title="Administrar Materia Prima"
        columns={[
          { header: '#', accessor: (_, i) => page * itemsPerPage + i + 1 },
          { header: 'Nombre', accessor: 'name' },
          { header: 'Descripción', accessor: 'description' },
          {
            header: 'Precio x m²',
            accessor: (m) => formatCRC(m.pricePerM2)
          }
          ,
          {
            header: 'Colores',
            accessor: (m) => (
              <div className="d-flex flex-wrap gap-1">
                {JSON.parse(m.colors || "[]").map((color, i) => (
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
            )
          }
        ]}
        data={pagedMaterials}
        actions={[
          {
            label: 'Editar',
            onClick: handleOpenEdit,
            className: 'btn-outline-secondary'
          },
          {
            label: 'Eliminar',
            onClick: (mat) => handleDelete(mat.id),
            className: 'btn-outline-danger'
          }
        ]}
        onAdd={handleOpenCreate}
        searchConfig={{
          value: searchTerm,
          onChange: setSearchTerm,
          onSearch: handleSearch,
          placeholder: 'Buscar por nombre, descripción o precio…'
        }}
        paginationConfig={{
          currentPage: page,
          totalPages: Math.ceil(filteredMaterials.length / itemsPerPage),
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
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, name: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Descripción</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={newMaterial.description}
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Precio por m²</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newMaterial.pricePerM2}
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, pricePerM2: e.target.value })
                    }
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
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={handleAddColor}
                    >
                      Agregar color
                    </button>
                  </div>
                  <div className="d-flex gap-2 mt-2 flex-wrap">
                    {newMaterial.colors.map((c, i) => (
                      <div
                        key={i}
                        style={{
                          backgroundColor: c,
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: '1px solid black',
                        }}
                        title={c}
                      />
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
    </DefaultLayout>
  );
};

export default MaterialsAdminPage;
