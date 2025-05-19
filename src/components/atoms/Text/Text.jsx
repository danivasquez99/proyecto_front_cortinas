import './style.css'
import PropTypes from 'prop-types';

const Text = ({ text }) => {
  return (
    <p className="atom-text">
      {text}
    </p>
  );
};

Text.propTypes = {
  text: PropTypes.string.isRequired,
};

export default Text;
