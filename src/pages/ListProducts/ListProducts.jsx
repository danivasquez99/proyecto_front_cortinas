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
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  const loadProducts = async () => {
    const result = await fetchProducts();
    setProducts(result);
    setFilteredProducts(result); // Al inicio, todos los productos
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = () => {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
    setPage(0);
  };

  const pagedProducts = filteredProducts.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const columns = ['#', 'Imagen', 'Nombre', 'Detalles', 'Precio', 'Stock', 'Fecha de Entrada', 'Acciones'];

  const data = pagedProducts.map((product, index) => [
    page * itemsPerPage + index + 1,
    product.imageUrl ? (
      <img
        src={product.imageUrl}
        alt={product.name}
        style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
      />
    ) : (
      <span>Sin imagen</span>
    ),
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


  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < filteredProducts.length;

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <h1 className="h3 m-0">Lista de Productos</h1>

          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-secondary" onClick={handleSearch}>
              Buscar
            </button>
            <button
              type="button"
              className="btn btn-primary px-4"
              style={{ minWidth: '200px' }}
              onClick={() => navigate('/products/new')}
            >
              <i className="bi bi-plus-lg me-2" />
              Agregar Producto
            </button>
          </div>
        </div>

        <Table columns={columns} data={data} />

        <div className="d-flex justify-content-between align-items-center mt-3">
          {hasPrev ? (
            <button className="btn btn-outline-primary" onClick={() => setPage(page - 1)}>
              &larr; Anterior
            </button>
          ) : <div />}
          <span>Página {page + 1} de {Math.ceil(filteredProducts.length / itemsPerPage)}</span>
          {hasNext ? (
            <button className="btn btn-outline-primary" onClick={() => setPage(page + 1)}>
              Siguiente &rarr;
            </button>
          ) : <div />}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ListProducts;
