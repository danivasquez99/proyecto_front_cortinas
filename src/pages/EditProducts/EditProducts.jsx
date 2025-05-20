// src/pages/EditProducts/EditProducts.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import Title from '../../components/atoms/Title/Title';
import Text from '../../components/atoms/Text/Text';
import IconSpec from '../../components/molecules/IconSpec/IconSpec';
import Form from '../../components/organisms/Form/Form';
import {
  getProductById,
  updateProduct,
  updateProductWithImage
} from '../../services/productService';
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

  const fields = [
    { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Nombre del producto' },
    { name: 'details', label: 'Detalles', type: 'textarea', placeholder: 'Descripción del producto' },
    {
      name: 'price',
      label: 'Precio',
      type: 'number',
      placeholder: '0.00',
      icon: <IconSpec icon="colon" size="20px" />
    },
    { name: 'stock', label: 'Stock', type: 'number', placeholder: '0' },
    { name: 'entryDate', label: 'Fecha de Entrada', type: 'date' },
    { name: 'image', label: 'Imagen del Producto', type: 'file', accept: 'image/*' } // NUEVO
  ];


  useEffect(() => {
    if (id) {
      getProductById(Number(id))
        .then((p) => {
          if (p) {
            setInitialData({
              name: p.name,
              details: p.details,
              price: p.price.toString(),
              stock: p.stock.toString(),
              entryDate: p.entryDate || ''
            });
          }
        })
        .catch((err) => console.error('Error cargando producto:', err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      // extraemos el archivo de la imagen (input type="file")
      const imageFile = data.image?.[0] || null;

      if (imageFile) {
        // Si hay imagen, usamos updateProductWithImage
        await updateProductWithImage(
          Number(id),
          data.name,
          data.details,
          parseFloat(data.price),
          parseInt(data.stock, 10),
          imageFile
        );
      } else {
        // Si no hay imagen, usamos updateProduct normal
        await updateProduct({
          id: Number(id),
          name: data.name,
          details: data.details,
          price: parseFloat(data.price),
          stock: parseInt(data.stock, 10),
          entryDate: data.entryDate,
        });
      }

      navigate('/products/list');
    } catch (error) {
      console.error('Error actualizando producto:', error);
    }
  };

  const handleCancel = () => navigate('/products/list');

  if (loading) {
    return (
      <DefaultLayout>
        <Text text="Cargando producto..." />
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="container mt-4">
        <Title level="h1" text="Editar Producto" />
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

export default EditProducts;
