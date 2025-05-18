import React from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import "./style.css";

const MaintenancePage = () => {
  return (
    <>
      <NavbarServicios />
      <div className="service-detail-container">
        <div className="service-detail-header">
          <img
            src="https://i.ibb.co/XkpDp8Sn/Servicio-Mantenimiento.jpg"
            alt="Mantenimiento"
            className="service-detail-icon"
          />
          <h1 className="service-detail-title">Mantenimiento de Cortinas</h1>
        </div>
        <p className="service-detail-description">
          Brindamos mantenimiento profesional para cortinas y persianas con el fin
          de alargar su vida últil. Nuestro servicio incluye limpieza, reparación y
          ajustes para que tus cortinas funcionen como nuevas. Es ideal tanto para
          hogares como para empresas que buscan un mantenimiento regular.
        </p>
        <div className="gallery">
          {Array.from({ length: 6 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/300/200?random=${i + 40}`}
              alt={`Mantenimiento ${i}`}
              className="gallery-img"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default MaintenancePage;