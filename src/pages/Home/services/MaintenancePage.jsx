import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import FooterBar from "../../../components/organisms/FooterBar/FooterBar";
import Button from "../../../components/atoms/Button/Button";
import "./stylesServices.css";

const MaintenancePage = () => {
  return (
    <>
      <NavbarServicios />
      <div className="service-container">
        <div className="service-header">
          <img
            src="https://i.ibb.co/XkpDp8Sn/Servicio-Mantenimiento.jpg"
            alt="Mantenimiento"
            className="service-icon"
          />
          <h1 className="service-title">Mantenimiento de Cortinas</h1>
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
          Brindamos mantenimiento profesional para cortinas y persianas con el fin
          de alargar su vida útil. Nuestro servicio incluye limpieza, reparación y
          ajustes para que tus cortinas funcionen como nuevas. Es ideal tanto para
          hogares como para empresas que buscan un mantenimiento regular.
        </p>

        <h3 className="service-gallery-title">Galería de trabajos realizados</h3>
        <div className="service-gallery">
          {Array.from({ length: 6 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/300/200?random=${i + 40}`}
              alt={`Mantenimiento ${i}`}
              className="service-gallery-img"
            />
          ))}
        </div>
      </div>
      <FooterBar />
    </>
  );
};

export default MaintenancePage;
