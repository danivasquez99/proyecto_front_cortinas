<<<<<<< HEAD
const Image = ({ source, altText }) => <img src={source} alt={altText} />

export default Image
=======
import { useState } from 'react';
import './style.css';

const FALLBACK_IMAGE_URL =
  'https://www.webempresa.com/foro/wp-content/uploads/wpforo/attachments/3200/318277=80538-Sin_imagen_disponible.jpg';

const Image = ({ source, altText }) => {
  const [hasError, setHasError] = useState(false);
  const imageSrc = !source || hasError ? FALLBACK_IMAGE_URL : source;

  return (
    <img
      className="app-image"
      src={imageSrc}
      alt={altText || 'Imagen no disponible'}
      onError={() => setHasError(true)}
    />
  );
};

export default Image;
>>>>>>> dev
