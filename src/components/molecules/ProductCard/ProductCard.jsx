
// File: src/components/molecules/ProductCard/ProductCard.jsx
import Title from "../../atoms/Title/Title";
import Text from "../../atoms/Text/Text";
import Image from "../../atoms/Image/Image";
import PropTypes from 'prop-types';
import {
  formatPrice,
  formatDate,
  getProductLink, // ← nuevo
} from './productCardLogic';


const ProductCard = ({ id, name, details, price, stock, imageUrl, entryDate }) => {
  const productUrl = getProductLink(id);

  return (
    <article className="card" style={{ width: '18rem' }}>
      <a href={productUrl}>
        <Image source={imageUrl} altText={`Imagen de ${name}`} className="card-img-top" />
      </a>
      <div className="card-body">
        <Title level="h5" text={name} className="card-title" />
        <Text text={details} className="card-text" />
      </div>
      <div className="card-footer">
        <small className="text-muted">
          <i className="fa fa-boxes me-2" aria-hidden="true"></i> {stock} unidades
        </small>
        <br />
        <small className="text-muted">
          <i className="fa fa-dollar-sign me-2" aria-hidden="true"></i> {formatPrice(price)}
        </small>
        {entryDate && (
          <>
            <br />
            <small className="text-muted">
              <i className="fa fa-calendar-alt me-2" aria-hidden="true"></i> Ingresado el {formatDate(entryDate)}
            </small>
          </>
        )}
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  details: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  stock: PropTypes.number.isRequired,
  imageUrl: PropTypes.string,
  entryDate: PropTypes.string,
};

export default ProductCard;
