import classnames from 'classnames';
import Text from '../../atoms/Text/Text';
import './style.css';
import PropTypes from 'prop-types';

const FooterBar = ({ fixed }) => {
  const currentYear = new Date().getFullYear(); // Obtener el año actual
  const footerClasses = classnames('footerBar', {
    fixed: fixed,
  });

  return (
    <footer className={footerClasses}>
      <Text text={`Todos los derechos reservados © ${currentYear} Creado por TonyML`} />
    </footer>
  );
};

FooterBar.propTypes = {
  fixed: PropTypes.bool,
};

export default FooterBar;
