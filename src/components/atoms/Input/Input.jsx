<<<<<<< HEAD
import './style.css'

const Input = ({ type, placeholder = "" }) => {
  return <input type={type} placeholder={placeholder} />
}

export default Input
=======
import './style.css';

const Input = ({ type, placeholder = "" }) => {
  return <input className="custom-input" type={type} placeholder={placeholder} />
}

export default Input;
>>>>>>> dev
