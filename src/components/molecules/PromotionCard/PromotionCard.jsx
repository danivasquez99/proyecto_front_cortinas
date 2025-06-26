import React from "react";
import "./style.css";

const PromotionCard = ({ title, discount, startDate, endDate, imageUrl }) => {
  return (
    <div className="promotion-card">
      <div className="promotion-icon-container">
        {/* Aquí va la imagen con la clase promotion-image */}
        <img src={imageUrl} alt={title} className="promotion-image" />
      </div>

      <div className="promotion-card-content">
        <h3 className="promotion-title">{title.toUpperCase()}</h3>
        <p className="promotion-discount">{discount}% de descuento</p>
        <p className="promotion-dates">
          Vigencia: {new Date(startDate).toLocaleDateString("es-CR")} -{" "}
          {new Date(endDate).toLocaleDateString("es-CR")}
        </p>
      </div>
    </div>
  );
};

export default PromotionCard;
