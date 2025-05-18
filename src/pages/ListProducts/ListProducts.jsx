import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import Table from '../../components/organisms/Table/Table';
import IconSpec from '../../components/molecules/IconSpec/IconSpec';
import ActionButtons from '../../components/molecules/ActionButtons/ActionButtons';
import { fetchProducts } from './listProductService';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

const ListProducts = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const itemsPerPage = 5; // Puedes cambiar este valor
  const navigate = useNavigate();

  const loadProducts = async () => {
    const result = await fetchProducts();
    setProducts(result);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Calcular los productos que se muestran en la página actual
  const pagedProducts = products.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const columns = [
    '#',
    'Nombre',
    'Detalles',
    'Precio',
    'Stock',
    'Fecha de Entrada',
    'Acciones'
  ];

  const data = pagedProducts.map((product, index) => [
    page * itemsPerPage + index + 1,
    product.name,
    product.details,
    <IconSpec icon="colon" size="24px" className="price-spec" key={`price-${product.idProduct}`}>
      {product.price.toFixed(2)}
    </IconSpec>,
    product.stock,
    product.entryDate ?? 'N/A',
    <ActionButtons
      key={product.idProduct}
      id={product.idProduct}
      type="products"
      onSuccess={loadProducts}
    />
  ]);

  // Control de navegación de páginas
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < products.length;

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h1 className="h3 m-0">Lista de Productos</h1>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/products/new')}
          >
            <i className="bi bi-plus-lg me-2" /> 
            Agregar Producto
          </button>
        </div>

        <Table columns={columns} data={data} />

        <div className="d-flex justify-content-between align-items-center mt-3">
          {/* Botón Anterior */}
          {hasPrev ? (
            <button className="btn btn-outline-primary" onClick={() => setPage(page - 1)}>
              &larr; Anterior
            </button>
          ) : (
            <div />
          )}

          <span>Página {page + 1} de {Math.ceil(products.length / itemsPerPage)}</span>

          {/* Botón Siguiente */}
          {hasNext ? (
            <button className="btn btn-outline-primary" onClick={() => setPage(page + 1)}>
              Siguiente &rarr;
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ListProducts;
