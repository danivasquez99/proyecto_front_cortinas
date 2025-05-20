import DefaultLayout from "../../components/templates/DefaultLayout";
import CardsSection from "../../components/organisms/CardsSection/CardsSection";
import { useEffect, useState } from "react";
import { fetchProducts } from './productService';
import './style.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <DefaultLayout>
      <CardsSection
        items={products}
        title="Últimos productos"
        subtitle="Novedades primavera 2022"
      />
      <CardsSection
        items={[...products].reverse()}
        highlighted
        title="Destacados"
        subtitle="Mejores ofertas"
      />
      <CardsSection
        items={products}
        title="Ofertas"
        subtitle="Productos rebajados por temporadas"
      />
    </DefaultLayout>
  );
};

export default ProductsPage;
