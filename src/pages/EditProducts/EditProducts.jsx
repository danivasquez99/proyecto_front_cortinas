// src/pages/EditProducts/EditProducts.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import Title from '../../components/atoms/Title/Title';
import Text from '../../components/atoms/Text/Text';
import Text from '../../components/molecules/IconSpec/IconSpec';
import Form from '../../components/organisms/Form/Form';
import { fetchProductById, updateProductById } from '../../services/editProductService';
import './style.css';

const EditProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState({
    name: '',
    details: '',
    price: '',
    stock: '',
    entryDate: ''
  });
  const [loading, setLoading] = useState(true);

  // Define fields for the generic form
  const fields = [
    { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Nombre del producto' },
    { name: 'details', label: 'Detalles', type: 'textarea', placeholder: 'Descripción del producto' },
    { name: 'price', label: 'Precio', type: 'number', placeholder: '0.00', icon: <IconSpec icon="colon" size="20px" /> },
    { name: 'stock', label: 'Stock', type: 'number', placeholder: '0' },
    { name: 'entryDate', label: 'Fecha de Entrada', type: 'date' }
  ];

  useEffect(() => {
    if (id) {
      fetchProductById(+id)
        .then(p => {
          setInitialData({
            name: p.name,
            details: p.details,
            price: p.price.toString(),
            stock: p.stock.toString(),
            entryDate: p.entryDate || ''
          });
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await updateProductById(+id, {
        name: data.name,
        details: data.details,
        price: parseFloat(data.price),
        stock: parseInt(data.stock, 10),
        entryDate: data.entryDate
      });
      navigate('/products');
    } catch (error) {
      console.error('Error actualizando producto:', error);
    }
  };

  const handleCancel = () => navigate('/products');

  if (loading) {
    return (
      <DefaultLayout>
        <Text text="Cargando producto..." />
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <Title level="h1" text="Editar Producto" />
      <Form
        fields={fields}
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        submitText="Actualizar"
        cancelText="Cancelar"
      />
    </DefaultLayout>
  );
};

export default EditProducts;
