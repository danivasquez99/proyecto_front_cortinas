// src/components/molecules/ActionButtons/ActionButtons.jsx
import { useNavigate } from 'react-router-dom';

// Importaciones específicas por tipo (descomenta según necesidad)
import { deleteProductById } from './productApi';
// import { deleteUserById } from './userApi';
// import { deleteOrderById } from './orderApi';
// import { deletePromotionById } from './promotionApi';
// import { deleteQuotationById } from './quotationApi';
// import { deleteRaffleById } from './raffleApi';
// import { deleteServiceById } from './serviceApi';

const ActionButtons = ({ id, type = 'products', onSuccess }) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      switch (type) {
        case 'products':
          await deleteProductById(id);
          break;
        default:
          console.warn(`Tipo no soportado: ${type}`);
          return;
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Error al eliminar:', err);
    }
  };

  

  const handleEdit = () => navigate(`/${type}/edit/${id}`);

  return (
    <div className="d-flex gap-2">
      <button onClick={handleEdit} className="btn btn-outline-secondary btn-sm" aria-label="Editar">
        <i className="fas fa-edit me-1"></i> Editar
      </button>
      <button onClick={handleDelete} className="btn btn-outline-danger btn-sm" aria-label="Eliminar">
        <i className="fas fa-trash-alt me-1"></i> Eliminar
      </button>
    </div>
  );
};

export default ActionButtons;
