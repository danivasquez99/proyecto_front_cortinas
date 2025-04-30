import HeaderBar from './../organisms/HeaderBar/HeaderBar'
import FooterBar from './../organisms/FooterBar/FooterBar'
import PropTypes from 'prop-types'

const DefaultLayout = ({ children }) => {
  return (
    <>
      <HeaderBar search />
      {children}
      <FooterBar fixed />
    </>
  )
}
DefaultLayout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default DefaultLayout
