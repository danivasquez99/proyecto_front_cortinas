import Icon from './../../atoms/Icon/Icon'
import './style.css'

const IconSpec = ({ children, icon, size = '24px' }) => {
    return (
        <span className='specification'>
            <Icon type={icon} size={size} /> {children}
        </span >
    )
}

export default IconSpec
