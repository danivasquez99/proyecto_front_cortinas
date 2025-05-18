import { useNavigate } from 'react-router-dom';
import IconSpec from '../../molecules/IconSpec/IconSpec'; // Ajusta ruta si es necesario
import './style.css';

// Importaciones específicas por tipo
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
    switch (type) {
      case 'products':
        await deleteProductById(id);
        break;
      case 'users':
        // await deleteUserById(id);
        break;
      case 'order':
        // await deleteOrderById(id);
        break;
      case 'promotion':
        // await deletePromotionById(id);
        break;
      case 'quotation':
        // await deleteQuotationById(id);
        break;
      case 'raffle':
        // await deleteRaffleById(id);
        break;
      case 'service':
        // await deleteServiceById(id);
        break;
      default:
        console.warn(`Tipo no soportado: ${type}`);
    }

    if (onSuccess) onSuccess();
  };

  const handleEdit = () => {
    navigate(`/${type}/edit/${id}`); // Redirecciona a "/tipo/edit/id"
  };

  return (
    <div className="action-buttons">
      <button onClick={handleEdit} className="btn-light" aria-label="Editar">
        <IconSpec icon="edit" size="20px" />
      </button>
      <button onClick={handleDelete} className="btn-warn" aria-label="Eliminar">
        <IconSpec icon="trash" size="20px" />
      </button>
    </div>
  );
};

export default ActionButtons;
