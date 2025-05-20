import React, { useEffect, useState } from "react";
import TitleHeader from "../../../components/organisms/TitleHeader/TitleHeader";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import ServiceCard from "../../../components/molecules/ServiceCard/ServiceCard";
import "./style.css";

const ServicesPage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/services")
      .then((response) => response.json())
      .then((data) => setServices(data))
      .catch((error) => console.error("Error al cargar servicios:", error));
  }, []);

  return (
    <>
      <NavbarServicios />
      <div className="services-container">
        <TitleHeader title="Nuestros Servicios" />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              name={service.name}
              description={service.description}
              estimatedCost={service.estimatedCost}
              estimatedDuration={service.estimatedDuration}
              imageUrl={service.imageUrl}
              onClick={() => {
                console.log("Servicio solicitado:", service.name);
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
