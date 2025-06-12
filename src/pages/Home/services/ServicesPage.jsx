import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import ServiceCard from "../../../components/molecules/ServiceCard/ServiceCard";
import "./style.css";

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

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
        <h2 className="text-2xl font-bold text-[#7a0000] px-8 mt-8 mb-4">Nuestros Servicios</h2>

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

        {/* 🔴 Botón rojo al final */}
        <div className="flex justify-end px-8 mt-8">
          <button
            onClick={() => navigate('/services/admin')}
            className="bg-[#7a0000] hover:bg-[#5c0000] text-white font-semibold py-2 px-4 rounded shadow"
          >
            Administrar Servicios
          </button>
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
