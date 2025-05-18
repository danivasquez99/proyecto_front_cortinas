// File: src/components/molecules/ProductCard/ProductCard.jsx
import Title from "../../atoms/Title/Title";
import Text from "../../atoms/Text/Text";
import IconSpec from "../IconSpec/IconSpec";
import Image from "../../atoms/Image/Image";
import './style.css';
import PropTypes from 'prop-types';
import {
  getCardClassNames,
  formatPrice,
  formatDate,
  getProductLink, // ← nuevo
} from './productCardLogic';


const ProductCard = ({ id, name, details, price, stock, imageUrl, entryDate }) => {
  const cardClassNames = getCardClassNames();
  const iconSize = '15px';
  const productUrl = getProductLink(id); // genera la URL

   return (
    <article className={`product-card ${cardClassNames}`}>
      <a href={productUrl}>
        <Image source={imageUrl} altText={`Imagen de ${name}`} />
      </a>

      <div className="details">
        <Title level="h3" text={name} />
        <Text text={details} />
        <footer>
          <IconSpec icon="stock" size={iconSize}>
            {stock} unidades
          </IconSpec>
          <IconSpec icon="colon" size={iconSize}>
            {formatPrice(price)}
          </IconSpec>
          {entryDate && (
            <IconSpec icon="calendar" size={iconSize}>
              Ingresado el {formatDate(entryDate)}
            </IconSpec>
          )}
        </footer>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  details: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  stock: PropTypes.number.isRequired,
  imageUrl: PropTypes.string,
  entryDate: PropTypes.string,
};

export default ProductCard;
