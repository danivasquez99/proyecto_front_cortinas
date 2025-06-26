import React from 'react';
import PropTypes from 'prop-types';
import './ModalDefinitive.css';

/**
 * ModalDefinitive: componente modal reutilizable con diseño uniforme.
 * Props:
 * - isOpen (bool): controla visibilidad.
 * - title (string): texto del encabezado.
 * - onClose (func): callback para cerrar.
 * - children (node): contenido dinámico del cuerpo.
 * - footer (node): botones o elementos del pie.
 */
const ModalDefinitive = ({ isOpen, title, onClose, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div className="modalDefinitive-overlay">
      <div className="modalDefinitive-dialog">
        <div className="modalDefinitive-content">
          <div className="modalDefinitive-header">
            <h5 className="modalDefinitive-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modalDefinitive-body">
            {children}
          </div>
          {footer && (
            <div className="modalDefinitive-footer">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

ModalDefinitive.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node,
  footer: PropTypes.node,
};

export default ModalDefinitive;
