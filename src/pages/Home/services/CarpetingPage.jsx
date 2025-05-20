import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import FooterBar from "../../../components/organisms/FooterBar/FooterBar";
import Button from "../../../components/atoms/Button/Button";
import "./stylesServices.css";

const CarpetingPage = () => {
  const galleryImages = [
    "https://picsum.photos/300?random=1",
    "https://picsum.photos/300?random=2",
    "https://picsum.photos/300?random=3",
    "https://picsum.photos/300?random=4",
    "https://picsum.photos/300?random=5",
    "https://picsum.photos/300?random=6"
  ];

  return (
    <>
      <NavbarServicios />
      <div className="service-container">
        <div className="service-header">
          <img
            src="https://i.ibb.co/XZkGbpXf/Alfombras-Interiores.jpg"
            alt="Alfombrados"
            className="service-icon"
          />
          <h1 className="service-title">Alfombrados</h1>
          <a
            href="https://wa.me/50686714763"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", marginLeft: "auto" }}
          >
            <Button text="Agendar cita" variant="dark" />
          </a>
        </div>

        <p className="service-description">
          Nuestro servicio de alfombrado incluye la instalación profesional de alfombras completas en hogares y oficinas, así como su mantenimiento preventivo. <br /><br />
          Garantizamos un acabado estético y duradero que transforma tus espacios en áreas acogedoras y elegantes. Usamos materiales de alta calidad y herramientas especializadas para asegurar una colocación impecable.
        </p>

        <h3 className="service-gallery-title">Galería de trabajos realizados</h3>
        <div className="service-gallery">
          {galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`Alfombra ${i + 1}`} className="service-gallery-img" />
          ))}
        </div>
      </div>
      <FooterBar />
    </>
  );
};

export default CarpetingPage;
