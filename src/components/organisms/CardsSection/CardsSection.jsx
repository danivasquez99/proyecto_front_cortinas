import React, { useState } from "react";
import classnames from "classnames";
import ProductCard from "../../molecules/ProductCard/ProductCard";
import TitleHeader from "../TitleHeader/TitleHeader";
import PropTypes from "prop-types";

const CardsSection = ({
  title,
  subtitle,
  items = [],
  highlighted = false,
  onEdit = null,
  sectionId = null,
}) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 4;
  const sectionClasses = classnames("p-4", {
    "bg-highlight": highlighted,
    "bg-white": !highlighted,
  });

  const pagedItems = items.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
  const hasPrev = page > 0;
  const hasNext = (page + 1) * itemsPerPage < items.length;

  return (
    <section className={sectionClasses} style={{ borderRadius: "8px" }}>
      <div className="d-flex justify-content-between align-items-center">
        <TitleHeader title={title} subtitle={subtitle} />
        {onEdit && (
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(sectionId)}
          >
            ✏️ Editar sección
          </button>
        )}
      </div>

      <div className="d-flex align-items-center mt-4">
        {hasPrev ? (
          <button
            className="btn btn-outline-custom me-3"
            onClick={() => setPage(page - 1)}
            aria-label="Anterior"
          >
            &larr;
          </button>
        ) : (
          <div style={{ width: "40px", marginRight: "1rem" }} />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "nowrap",
            gap: "3rem",
            flexGrow: 1,
            overflowX: "auto",
            paddingBottom: "32px",
          }}
        >
          {pagedItems.map((item) => (
            <div
              key={item.id}
              style={{
                flex: "0 0 auto",
                width: "18%",
                minWidth: "150px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <ProductCard {...item} />
              </div>
            </div>
          ))}
        </div>

        {hasNext ? (
          <button
            className="btn btn-outline-custom ms-3"
            onClick={() => setPage(page + 1)}
            aria-label="Siguiente"
          >
            &rarr;
          </button>
        ) : (
          <div style={{ width: "40px", marginLeft: "1rem" }} />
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
  onEdit: PropTypes.func,
  sectionId: PropTypes.string,
};

export default CardsSection;
