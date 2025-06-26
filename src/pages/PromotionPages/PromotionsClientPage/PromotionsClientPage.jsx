// src/pages/client/PromotionsPage.tsx
import React, { useEffect, useState } from "react";
import NavbarServicios from "../../../components/organisms/NavbarServicios/NavbarServicios";
import PromotionCard from "../../../components/molecules/PromotionCard/PromotionCard"; 
import FooterBar from "../../../components/organisms/FooterBar/FooterBar";
import { fetchEnabledPromotions } from "../../../services/PromotionService";
import "./style.css";

const PromotionsClientPage = () => {
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    const loadPromotions = async () => {
      const allPromotions = await fetchEnabledPromotions();
      setPromotions(allPromotions);
    };

    loadPromotions();
  }, []);

  return (
    <>
      <NavbarServicios />
      <div className="promotions-container">
        <h2 className="text-2xl font-bold text-[#7a0000] px-8 mt-8 mb-4">
          Nuestras Promociones
        </h2>

        <div className="promotions-grid">
          {promotions.length === 0 ? (
            <p className="text-center w-100">No hay promociones disponibles en este momento.</p>
          ) : (
            promotions.map((promotion) => (
              <PromotionCard
                key={promotion.idPromotion}
                title={promotion.title}
                discount={promotion.discount}
                startDate={promotion.startDate}
                endDate={promotion.endDate}
                imageUrl={promotion.imageUrl}
              />
            ))
          )}
        </div>
      </div>

      <FooterBar />
    </>
  );
};

export default PromotionsClientPage;
