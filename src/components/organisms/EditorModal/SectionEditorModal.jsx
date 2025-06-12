import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import './style.css';

const SectionEditorModal = ({ visible, onClose, section, allProducts, onSave }) => {
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    if (section) {
      setSelectedIds(section.productIds);
    }
  }, [section]);

  const toggleProduct = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    onSave({ ...section, productIds: selectedIds });
    onClose();
  };

  if (!visible || !section) return null;

  return (
    <div className="section-editor-modal__backdrop">
      <div className="section-editor-modal__content">
        <h3 className="section-editor-modal__title">
          Editar sección: {section.title}
        </h3>
        <div className="section-editor-modal__checkbox-list">
          {allProducts.map((product) => (
            <label key={product.idProduct}>
              <input
                type="checkbox"
                checked={selectedIds.includes(product.idProduct)}
                onChange={() => toggleProduct(product.idProduct)}
              />
              {product.name}
            </label>
          ))}
        </div>
        <div className="section-editor-modal__buttons">
          <button onClick={handleSave} className="btn btn-success">Guardar</button>
          <button onClick={onClose} className="btn btn-secondary">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

SectionEditorModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  section: PropTypes.object,
  allProducts: PropTypes.array.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default SectionEditorModal;
