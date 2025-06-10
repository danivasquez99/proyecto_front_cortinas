// src/pages/EditOrders/EditOrders.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import Title from '../../components/atoms/Title/Title';
import Text from '../../components/atoms/Text/Text';
import Form from '../../components/organisms/Form/Form';
import { getPromotionById, updatePromotion } from '../../../services/PromotionService';


const EditPromotion = () => {
  const { idPromotion } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState({
    title: '',
    discount: '',
    startDate: '',
    endDate: '',
    imageUrl: ''
  });

  const [loading, setLoading] = useState(true);

  const fields = [
    { name: 'title', label: 'Título', type: 'text', placeholder: 'Ej: Oferta 2x1' },
    { name: 'discount', label: 'Descuento', type: 'number', placeholder: 'Ej: 2' },
    { name: 'startDate', label: 'Fecha de inicio', type: 'date' },
    { name: 'endDate', label: 'Fecha de finalización', type: 'date' },
  ];


  useEffect(() => {
    if (idPromotion) {
      getPromotionById(Number(idPromotion))
        .then((promotion) => {
          if (promotion) {
            setInitialData({
              title: promotion.title || '',
              discount: promotion.discount?.toString() || '',
              startDate: promotion.startDate || '',
              endDate: promotion.endDate || '',

              // falta imageUrl y talvez createdAt
            });
          }
        })
        .catch((err) => console.error('Error cargando las promociones:', err))
        .finally(() => setLoading(false));
    }
  }, [idPromotion]);

  const handleSubmit = async (data) => {
    try {
      await updateOrder({
        id: Number(idPromotion),
        title: data.title,
        discount: parseFloat(data.discount),
        startDate: data.startDate,
        endDate: data.endDate,
        // falta imageUrl y talvez createdAt
      });
      navigate('/promotions/list');
    } catch (error) {
      console.error('Error actualizando la promoción:', error);
    }
  };

  const handleCancel = () => navigate('/promotions/list');

  if (loading) {
    return (
      <DefaultLayout>
        <Text text="Cargando la promoción..." />
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="container mt-4">
        <Title level="h1" text="Editar Orden" />
        <Form
          fields={fields}
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="Actualizar"
          cancelText="Cancelar"
        />
      </div>
    </DefaultLayout>
  );
};

export default EditPromotion;
