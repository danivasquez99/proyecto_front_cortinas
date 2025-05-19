import DefaultLayout from "../../../components/templates/DefaultLayout";
import CardsSection from "../../../components/organisms/CardsSection/CardsSection";
import { useEffect, useState } from "react";
import serviceData from '../../../Pruebas_data/services.json';
import '../style.css';

const Servicios = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    setServices(serviceData.services);
  }, []);

  return (
    <DefaultLayout>
      <CardsSection
        items={services}
        title="Nuestros Servicios"
        subtitle="Conocé lo que ofrecemos"
      />
    </DefaultLayout>
  );
};

export default Servicios;
