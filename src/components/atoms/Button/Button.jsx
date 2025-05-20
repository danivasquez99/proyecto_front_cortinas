
// src/components/atoms/Button/Button.jsx
import classnames from 'classnames';
import Icon from '../Icon/Icon';
import './style.css';

const Button = ({ variant = 'light', text, icon, onClick, children }) => {
  const buttonClasses = classnames('my-button', {

    dark: variant === 'dark',
    light: variant === 'light',
    warning: variant === 'warn',
    hasIcon: icon
  });

  return (
    <button className={buttonClasses} onClick={onClick}>
      {icon && <Icon type={icon} />}
      {text || children}
    </button>
  );
};

export default Button;
