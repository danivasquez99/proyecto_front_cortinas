import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import FooterBar from "../../../components/organisms/FooterBar/FooterBar";
import Button from "../../../components/atoms/Button/Button";
import "./stylesServices.css";

const QuotationPage = () => {
  const galleryImages = [
    "https://picsum.photos/300?random=11",
    "https://picsum.photos/300?random=12",
    "https://picsum.photos/300?random=13",
    "https://picsum.photos/300?random=14",
    "https://picsum.photos/300?random=15",
    "https://picsum.photos/300?random=16"
  ];

  return (
    <>
      <NavbarServicios />
      <div className="service-container">
        <div className="service-header">
          <div className="service-info">
            <img
              src="https://i.ibb.co/7JTPsFwj/Servicio-Cotizacion.jpg"
              alt="Cotización"
              className="service-icon"
            />
            <h1 className="service-title">Cotizar Instalación de Cortinas y Persianas</h1>
          </div>
          <div className="service-button-container">
            <a
              href="https://wa.me/50686714763"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button text="Agendar cita" />
            </a>
          </div>
        </div>

        <p className="service-description">
          Con nuestro servicio de cotización podés agendar una cita con nuestros expertos
          para medir tus ventanas y conocer las opciones disponibles. Te brindamos
          una cotización sin compromiso basada en tus gustos y necesidades, para que
          elijas con seguridad el diseño ideal para tu hogar u oficina.
        </p>

        <h3 className="service-gallery-title">Galería de trabajos realizados</h3>
        <div className="service-gallery">
          {galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`Trabajo ${i + 1}`} className="service-gallery-img" />
          ))}
        </div>
      </div>
      <FooterBar />
    </>
  );
};

export default QuotationPage;
