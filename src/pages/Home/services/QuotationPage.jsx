import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import "./style.css";

const QuotationPage = () => {
  return (
    <>
      <NavbarServicios />
      <div className="service-detail-container">
        <div className="service-detail-header">
          <img
            src="https://i.ibb.co/7JTPsFwj/Servicio-Cotizacion.jpg"
            alt="Cotización"
            className="service-detail-icon"
          />
          <h1 className="service-detail-title">Cotizar Instalación de Cortinas y Persianas</h1>
        </div>
        <p className="service-detail-description">
          Con nuestro servicio de cotización podés agendar una cita con nuestros expertos
          para medir tus ventanas y conocer las opciones disponibles. Te brindamos
          una cotización sin compromiso basada en tus gustos y necesidades, para que
          elijas con seguridad el diseño ideal para tu hogar u oficina.
        </p>
        <div className="gallery">
          {Array.from({ length: 6 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/300/200?random=${i + 30}`}
              alt={`Cotizacion ${i}`}
              className="gallery-img"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default QuotationPage;
