import './style.css'
import PropTypes from 'prop-types';

const Text = ({ text }) => {
<<<<<<< HEAD
  const currentYear = new Date().getFullYear(); // Obtener el año actual

  return (
    <p>
      {text} &copy; {currentYear} Creado por TonyML
    </p>
  );
}
=======
  return (
    <p className="atom-text">
      {text}
    </p>
  );
};

>>>>>>> dev
Text.propTypes = {
  text: PropTypes.string.isRequired,
};

export default Text;
