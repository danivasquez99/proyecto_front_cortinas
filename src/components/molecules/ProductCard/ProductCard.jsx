import classnames from "classnames"
import Title from "../../atoms/Title/Title"
import Text from "../../atoms/Text/Text"
import IconSpec from '../IconSpec/IconSpec'
import Image from "../../atoms/Image/Image"
import './style.css'
import PropTypes from 'prop-types'

const ProductCard = ({ alt, image, name, description, stock, price }) => {

    const cardClassNames = classnames('card', {
        hasImage: image
    })

    return (
        <article className={cardClassNames}>
            {image && <Image source={image} altText={alt} />}
            <div className="details">
                <Title level="h3" text={name} />
                <Text text={description} />
                <footer>
                    <IconSpec icon="flag">{stock} unidades.</IconSpec>
                    <IconSpec icon="info">₡ {price} </IconSpec>
                </footer>
            </div>
        </article>
    )
}

ProductCard.propTypes = {
    alt: PropTypes.string.isRequired,
    image: PropTypes.string,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    stock: PropTypes.number.isRequired,
    price: PropTypes.number.isRequired,
}

export default ProductCard
