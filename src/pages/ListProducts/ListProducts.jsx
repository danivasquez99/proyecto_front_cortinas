import { useEffect, useState } from "react";
import DefaultLayout from "../../components/templates/DefaultLayout";
import Table from "../../components/organisms/Table/Table";
import ActionButtons from "../../components/molecules/ActionButtons/ActionButtons";
import { fetchProducts } from "./listProductService";

const ListProducts = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const result = await fetchProducts();
    setProducts(result);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const columns = [
    'ID',
    'Nombre',
    'Detalles',
    'Precio',
    'Stock',
    'Fecha de Entrada',
    'Acciones'
  ];

  const data = products.map((product) => [
    product.idProduct,
    product.name,
    product.details,
    `$${product.price.toFixed(2)}`,
    product.stock,
    product.entryDate ?? 'N/A',
    <ActionButtons
      key={product.idProduct}
      id={product.idProduct}
      type="products"
      onSuccess={loadProducts} // recarga al eliminar
    />
  ]);

  return (
    <DefaultLayout>
      <h1 style={{ marginBottom: '1rem' }}>Lista de Productos</h1>
      <Table columns={columns} data={data} />
    </DefaultLayout>
  );
};

export default ListProducts;
