<<<<<<< HEAD
import classnames from "classnames"
import ProductCard from "./../../molecules/ProductCard/ProductCard"
import TitleHeader from "../TitleHeader/TitleHeader"
import './style.css'
import PropTypes from 'prop-types'

const CardsSection = ({
    title,
    subtitle,
    items = [],
    highlighted = false
}) => {

    const cardsSliderClassnames = classnames('cards-slider', {
        special: highlighted
    })

    return (
        <section className={cardsSliderClassnames}>
            <TitleHeader title={title} subtitle={subtitle} />
            <div className="slider">
                {items.map((item, idx) => <ProductCard key={idx} {...item} />)}
            </div>
        </section>
    )
}
CardsSection.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    items: PropTypes.array,
    highlighted: PropTypes.bool
}

export default CardsSection
=======
import React, { useState } from "react";
import classnames from "classnames";
import ProductCard from "./../../molecules/ProductCard/ProductCard";
import TitleHeader from "../TitleHeader/TitleHeader";
import PropTypes from "prop-types";

const CardsSection = ({
  title,
  subtitle,
  items = [],
  highlighted = false,
}) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 5; // Máximo visible por página

  // Clases para sección con colores personalizados
  const sectionClasses = classnames("p-4", {
    // si highlight, fondo gris claro con opacidad
    "bg-highlight": highlighted,
    "bg-white": !highlighted,
  });

  // Items visibles en la página actual
  const pagedItems = items.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < items.length;

  return (
    <section className={sectionClasses} style={{ borderRadius: "8px" }}>
      <TitleHeader title={title} subtitle={subtitle} />

      <div className="d-flex align-items-center">
        {/* Botón anterior */}
        {hasPrev ? (
          <button
            className="btn btn-outline-custom me-2"
            onClick={() => setPage(page - 1)}
            aria-label="Anterior"
          >
            &larr;
          </button>
        ) : (
          <div style={{ width: "40px", marginRight: "0.5rem" }} />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "nowrap",
            gap: "1rem",
            flexGrow: 1,
            overflowX: "auto", // si quieres scroll horizontal cuando no quepan
          }}
        >
          {pagedItems.map((item) => (
            <div
              key={item.id}
              style={{
                flex: "0 0 auto",
                width: "18%", // ancho flexible para 5 cartas max
                minWidth: "150px", // para responsividad mínima
              }}
            >
              <ProductCard
                id={item.id.toString()}
                name={item.name}
                details={item.details}
                price={item.price}
                stock={item.stock}
                imageUrl={item.imageUrl}
                entryDate={item.entryDate}
              />
            </div>
          ))}
        </div>

        {/* Botón siguiente */}
        {hasNext ? (
          <button
            className="btn btn-outline-custom ms-2"
            onClick={() => setPage(page + 1)}
            aria-label="Siguiente"
          >
            &rarr;
          </button>
        ) : (
          <div style={{ width: "40px", marginLeft: "0.5rem" }} />
        )}
      </div>

      {/* Aquí puedes agregar paginación más adelante si quieres */}
    </section>
  );
};

CardsSection.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  items: PropTypes.array,
  highlighted: PropTypes.bool,
};

export default CardsSection;
>>>>>>> dev
