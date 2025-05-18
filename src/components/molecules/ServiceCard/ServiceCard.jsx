import React from "react";
import "./style.css";

const ServiceCard = (props) => {
  return (
    <div className="service-card">
      <div className="service-icon-container">
        <img src={props.imageUrl} alt={props.name} className="service-icon" />
      </div>

      <div className="service-card-content">
        <h3 className="service-title">{props.name.toUpperCase()}</h3>
        <p className="service-duration">{props.estimatedDuration}</p>
        <p className="service-description">{props.description}</p>
       
        <button className="obtener-btn" onClick={props.onClick}>
          Obtener servicio
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
