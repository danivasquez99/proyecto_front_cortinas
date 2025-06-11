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
        title="Cortinas"
        subtitle="Confeccion y materias primas de alta calidad"
      />
      <CardsSection
        items={[...products].reverse()}
        highlighted
        title="Persianas"
        subtitle="Las mejores persianas del caribe"
      />
      <CardsSection
        items={products}
        title="Alfombras"
        subtitle="Alfombrados parciales o totales"
      />

      <CardsSection
        items={products}
        title="Roperos"
        subtitle="Manten tu ropa siempre organizada"
      />

      <CardsSection
        items={products}
        title="Puertas"
        subtitle="Puertas regulares y deslizantes de la mejor calidad"
      />

      <CardsSection
        items={products}
        title="Hidrofugos"
        subtitle="Los mejores hidrofugos del caribe"
      />

      <CardsSection
        items={products}
        title="Decoracion de paredes"
        subtitle="Lo mejor en leds y colgantes"
      />

      <CardsSection
        items={products}
        title="Hidrofugos"
        subtitle="Los mejores hidrofugos del caribe"
      />
    </DefaultLayout>
  );
};

export default ProductsPage;
