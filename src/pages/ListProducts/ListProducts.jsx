import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import { getAllProducts, deleteProduct } from '../../services/productService';
import 'bootstrap/dist/css/bootstrap.min.css';

const ListProducts = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      const result = await getAllProducts();
      setProducts(result);
      setFilteredProducts(result);
    } catch (error) {
      console.error('Error cargando productos:', error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = () => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredProducts(products);
      setPage(0);
      return;
    }
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      (p.details && p.details.toLowerCase().includes(term)) ||
      p.price.toString().includes(term)
    );
    setFilteredProducts(filtered);
    setPage(0);
  };

  // Paginación
  const pagedProducts = filteredProducts.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < filteredProducts.length;

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2" style={{ minHeight: 'auto' }}>
          <h1 className="h3 m-0">Lista de Productos</h1>

          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar producto por nombre, detalles o precio…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              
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

        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Detalles</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Fecha de Entrada</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pagedProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center">No se encontraron productos</td>
                </tr>
              ) : (
                pagedProducts.map((product, idx) => (
                  <tr key={product.idProduct}>
                    <td>{page * itemsPerPage + idx + 1}</td>
                    <td>
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                      ) : (
                        <span>Sin imagen</span>
                      )}
                    </td>
                    <td>{product.name}</td>
                    <td>{product.details}</td>
                    <td>₡{product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>{product.entryDate ?? 'N/A'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        onClick={() => navigate(`/products/edit/${product.idProduct}`)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={async () => {
                          await deleteProduct(product.idProduct);
                          loadProducts();
                        }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          {hasPrev ? (
            <button className="btn btn-outline-primary" onClick={() => setPage(page - 1)}>
              &larr; Anterior
            </button>
          ) : (
            <div />
          )}
          <span>Página {page + 1} de {Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage))}</span>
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