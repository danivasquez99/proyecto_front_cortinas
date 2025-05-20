// InteriorDesignPage.jsx
import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import FooterBar from "../../../components/organisms/FooterBar/FooterBar";
import Button from "../../../components/atoms/Button/Button";
import "./stylesServices.css";

const InteriorDesignPage = () => {
  return (
    <>
      <NavbarServicios />
      <div className="service-container">
        <div className="service-header">
          <img
            src="https://i.ibb.co/wFgp84Tc/Servicio-Interiores.jpg"
            alt="Diseño de interiores"
            className="service-icon"
          />
          <h1 className="service-title">Diseño de Interiores</h1>
          <Button
            text="Agendar cita"
            className="whatsapp-btn"
            onClick={() => window.open("https://wa.me/50686714763", "_blank")}
          />
        </div>
        <p className="service-description">
          Nuestro servicio de diseño de interiores está enfocado en transformar espacios
          comunes en ambientes funcionales y estéticamente agradables. Brindamos
          asesoría personalizada para optimizar closets, muebles, puertas, instalaciones
          hidrofúgos y más. Nuestro equipo de diseñadores trabaja con las mejores herramientas
          y tendencias para lograr resultados que reflejan tu estilo y necesidad.
        </p>
        <h3 className="service-gallery-title">Galería de trabajos realizados</h3>
        <div className="service-gallery">
          {Array.from({ length: 6 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/300/200?random=${i + 20}`}
              alt={`Interior Design ${i}`}
              className="service-gallery-img"
            />
          ))}
        </div>
      </div>
      <FooterBar />
    </>
  );
};

export default InteriorDesignPage;
