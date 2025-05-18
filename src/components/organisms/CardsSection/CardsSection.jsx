import classnames from "classnames"
import ProductCard from "./../../molecules/ProductCard/ProductCard"
import TitleHeader from "../TitleHeader/TitleHeader"
import './style.css'
import PropTypes from 'prop-types'

const CardsSection = ({
    title,
    subtitle,
    items = [],
    highlighted = false
}) => {

    const cardsSliderClassnames = classnames('cards-slider', {
        special: highlighted
    })

    return (
        <section className={cardsSliderClassnames}>
            <TitleHeader title={title} subtitle={subtitle} />
            <div className="slider">
                {items.map((item) => (
                    <ProductCard
                        key={item.id}
                        id={item.id} 
                        name={item.name}
                        details={item.details}
                        price={item.price}
                        stock={item.stock}
                        imageUrl={item.imageUrl}
                        entryDate={item.entryDate}
                    />
                ))}
            </div>
        </section>
    )
}
CardsSection.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    items: PropTypes.array,
    highlighted: PropTypes.bool
}

export default CardsSection
