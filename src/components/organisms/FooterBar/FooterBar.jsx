import PropTypes from 'prop-types';
import './style.css'; // Asegurate de tener este archivo

const FooterBar = ({ fixed }) => {
  const currentYear = new Date().getFullYear();
  const footerClassName = fixed ? 'footerBar fixed' : 'footerBar';

  return (
    <footer className={footerClassName}>
      <p>Todos los derechos reservados © {currentYear} | Creado por Angel, Tony, Daniel y Josias</p>
    </footer>
  );
};

FooterBar.propTypes = {
  fixed: PropTypes.bool,
};

export default FooterBar;
