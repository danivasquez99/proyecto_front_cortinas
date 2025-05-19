import HeaderBar from './../organisms/HeaderBar/HeaderBar'
import NavbarServicios from '../organisms/NavbarServicios/NavbarServicios'
import FooterBar from './../organisms/FooterBar/FooterBar'
import PropTypes from 'prop-types'

const DefaultLayout = ({ children }) => {
  return (
    <>
      <NavbarServicios search />
      {children}
      <FooterBar fixed />
    </>
  )
}
DefaultLayout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default DefaultLayout
