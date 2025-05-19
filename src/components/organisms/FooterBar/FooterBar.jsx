<<<<<<< HEAD
import classnames from 'classnames'
import Text from '../../atoms/Text/Text'
import './style.css'
import PropTypes from 'prop-types'

const FooterBar = ({ fixed }) => {

    const footerClasses = classnames('footerBar', {
        fixed: fixed
    })

    return (
        <footer className={footerClasses}>
            <Text text={'Todos los derechos reservados'} />
        </footer>
    )
}
FooterBar.propTypes = {
    fixed: PropTypes.bool
}

export default FooterBar
=======
import classnames from 'classnames';
import Text from '../../atoms/Text/Text';
import PropTypes from 'prop-types';

const FooterBar = ({ fixed }) => {
  const currentYear = new Date().getFullYear();
  const footerClasses = classnames('bg-light border-top shadow-sm text-center py-3', {
    'fixed-bottom': fixed,
  });

  return (
    <footer className={footerClasses}>
      <Text text={`Todos los derechos reservados © ${currentYear} Creado por TonyML`} className="text-muted small m-0" />
    </footer>
  );
};

FooterBar.propTypes = {
  fixed: PropTypes.bool,
};

export default FooterBar;
// FooterBar.jsx
>>>>>>> dev
