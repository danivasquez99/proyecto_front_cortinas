import DefaultLayout from "../../components/templates/DefaultLayout";
import CardsSection from "../../components/organisms/CardsSection/CardsSection";
import { useEffect, useState } from "react";
import productData from '../../Pruebas_data/products.json';
import { Link } from 'react-router-dom';
import Button from "../../components/atoms/Button/Button"; // ajustá la ruta si es distinta

import './style.css';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productData.products);
  }, []);

  return (
    <DefaultLayout>
      {/* ✅ Botón agregado solo en esta página */}
      <div style={{ padding: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
        <Link to="/servicios">
          <Button text="Servicios" variant="light" />
        </Link>
      </div>

      <CardsSection items={products} title="Últimos productos" subtitle="Novedades de productos" />
      <CardsSection items={[...products].reverse()} highlighted title="Destacados" subtitle="Mejores ofertas" />
      <CardsSection items={products} title="Ofertas" subtitle="Productos rebajados por temporadas" />
    </DefaultLayout>
  );
};

export default Home;
