import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import "./CarpetingPage.css";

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
      <div className="carpet-container">
        <div className="carpet-header">
          <img
            src="https://i.ibb.co/XZkGbpXf/Alfombras-Interiores.jpg"
            alt="Alfombrados"
            className="carpet-icon"
          />
          <h1 className="carpet-title">Alfombrados</h1>
        </div>

        <p className="carpet-description">
          Nuestro servicio de alfombrado incluye la instalación profesional de alfombras completas en hogares y oficinas, así como su mantenimiento preventivo. <br /><br />
          Garantizamos un acabado estético y duradero que transforma tus espacios en áreas acogedoras y elegantes. Usamos materiales de alta calidad y herramientas especializadas para asegurar una colocación impecable.
        </p>

        <h3 className="carpet-gallery-title">Galería de trabajos realizados</h3>
        <div className="carpet-gallery">
          {galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`Alfombra ${i + 1}`} className="carpet-gallery-img" />
          ))}
        </div>
      </div>
    </>
  );
};

export default CarpetingPage;
