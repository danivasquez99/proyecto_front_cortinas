// src/components/atoms/Label/Label.jsx
import React from 'react';
import './style.css';

/**
 * Atom: Label
 * Props:
 * - text: string (label content)
 * - htmlFor?: string (input id this label is for)
 * - className?: string (additional CSS classes)
 */
const Label = ({ text, htmlFor, className = '' }) => {
  return (
    <label htmlFor={htmlFor} className={`atom-label ${className}`}> 
      {text}
    </label>
  );
};

export default Label;