import Icon from './../../atoms/Icon/Icon';
import './style.css';

const IconSpec = ({ children, icon, size = '24px', className = '' }) => {
  return (
    <span className={`specification ${className}`}>
      <Icon type={icon} size={size} /> {children}
    </span>
  );
};

export default IconSpec;
