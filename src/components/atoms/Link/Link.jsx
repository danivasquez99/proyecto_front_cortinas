import React from 'react';
import PropTypes from 'prop-types';
import './style.css';

const Link = ({ to, children }) => (
  <a href={to} className="link">
    {children}
  </a>
);
Link.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Link;
