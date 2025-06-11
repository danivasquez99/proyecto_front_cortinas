// src/pages/EditOrders/EditOrders.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import Title from '../../components/atoms/Title/Title';
import Text from '../../components/atoms/Text/Text';
import Form from '../../components/organisms/Form/Form';
import {
  getOrderById,
  updateOrder
} from '../../services/orderService'; // <-- Importa tu servicio


const EditOrders = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState({
    orderDate: '',
    totalAmount: '',
    status: ''
  });

  const [loading, setLoading] = useState(true);

  const fields = [
    { name: 'status', label: 'Estado', type: 'text', placeholder: 'Ej: En proceso, Enviado, etc.' },
    { name: 'orderDate', label: 'Fecha Creación', type: 'date' },
    {
      name: 'totalAmount',
      label: 'Total',
      type: 'number',
      placeholder: '0.00',
      icon: 'colon'
    }
  ];


  useEffect(() => {
    if (id) {
      getOrderById(Number(id))
        .then((o) => {
          if (o) {
            setInitialData({
              orderDate: o.orderDate || '',
              totalAmount: o.total?.toString() || '',
              status: o.status || ''
            });
          }
        })
        .catch((err) => console.error('Error cargando orden:', err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await updateOrder({
        id: Number(id),
        customerName: data.customerName,
        orderDate: data.orderDate,
        totalAmount: parseFloat(data.totalAmount),
        status: data.status
      });
      navigate('/order/list');
    } catch (error) {
      console.error('Error actualizando orden:', error);
    }
  };

  const handleCancel = () => navigate('/order/list');

  if (loading) {
    return (
      <DefaultLayout>
        <Text text="Cargando orden..." />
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

export default EditOrders;
