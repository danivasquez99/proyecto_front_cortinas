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
  const itemsPerPage = 4; // Ajusta según cuántos quieras mostrar visible en pantalla

  const sectionClasses = classnames("p-4", {
    "bg-warning bg-opacity-25": highlighted,
  });

  // Productos visibles en la página actual
  const pagedItems = items.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < items.length;

  return (
    <section className={sectionClasses}>
      <TitleHeader title={title} subtitle={subtitle} />

      <div className="d-flex align-items-center">
        {/* Botón anterior */}
        {hasPrev ? (
          <button
            className="btn btn-outline-primary me-2"
            onClick={() => setPage(page - 1)}
            aria-label="Anterior"
          >
            &larr;
          </button>
        ) : (
          <div style={{ width: "40px", marginRight: "0.5rem" }} />
        )}

        <div className="d-flex flex-wrap gap-3 flex-grow-1">
          {pagedItems.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              name={item.name}
              details={item.details}
              price={item.price}
              stock={item.stock}
              imageUrl={item.imageUrl}
              entryDate={item.entryDate}
            />
          ))}
        </div>

        {/* Botón siguiente */}
        {hasNext ? (
          <button
            className="btn btn-outline-primary ms-2"
            onClick={() => setPage(page + 1)}
            aria-label="Siguiente"
          >
            &rarr;
          </button>
        ) : (
          <div style={{ width: "40px", marginLeft: "0.5rem" }} />
        )}
      </div>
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
