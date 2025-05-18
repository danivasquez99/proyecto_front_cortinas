import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import "./style.css";

const InteriorDesignPage = () => {
  return (
    <>
      <NavbarServicios />
      <div className="service-detail-container">
        <div className="service-detail-header">
          <img
            src="https://i.ibb.co/wFgp84Tc/Servicio-Interiores.jpg"
            alt="Diseño de interiores"
            className="service-detail-icon"
          />
          <h1 className="service-detail-title">Diseño de Interiores</h1>
        </div>
        <p className="service-detail-description">
          Nuestro servicio de diseño de interiores está enfocado en transformar espacios
          comunes en ambientes funcionales y estéticamente agradables. Brindamos
          asesoría personalizada para optimizar closets, muebles, puertas, instalaciones
          hidrofúgos y más. Nuestro equipo de diseñadores trabaja con las mejores herramientas
          y tendencias para lograr resultados que reflejan tu estilo y necesidad.
        </p>
        <div className="gallery">
          {Array.from({ length: 6 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/300/200?random=${i + 20}`}
              alt={`Interior Design ${i}`}
              className="gallery-img"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default InteriorDesignPage;