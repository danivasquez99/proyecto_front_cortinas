import React from 'react';
import PropTypes from 'prop-types';
import Icon from '../../atoms/Icon/Icon';

const MenuIcon = ({ toggleMenu }) => (
  <button
    className="menu-icon"
    onClick={toggleMenu}
  >
    <Icon type="menu" />
  </button>
);
MenuIcon.propTypes = {
  toggleMenu: PropTypes.func.isRequired,
};

export default MenuIcon;
