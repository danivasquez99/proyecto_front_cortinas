import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

const ServiceCard = (props) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    const serviceName = props.name.toLowerCase();

    if (serviceName.includes("cotización")) {
      navigate("/services/quotation");
    } else if (serviceName.includes("mantenimiento")) {
      navigate("/services/maintenance");
    } else if (serviceName.includes("alfombrado") || serviceName.includes("alfombra")) {
      navigate("/services/carpeting");
    } else if (serviceName.includes("diseño")) {
      navigate("/services/interior-design");
    } else {
      console.warn("Ruta no definida para:", props.name);
    }
  };

  return (
    <div className="service-card">
      <div className="service-icon-container">
        <img src={props.imageUrl} alt={props.name} className="service-icon" />
      </div>

      <div className="service-card-content">
        <h3 className="service-title">{props.name.toUpperCase()}</h3>
        <p className="service-duration">{props.estimatedDuration}</p>
        <p className="service-description">{props.description}</p>

        <button className="obtener-btn" onClick={handleNavigation}>
          Obtener servicio
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
