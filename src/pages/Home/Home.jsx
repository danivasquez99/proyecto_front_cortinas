import DefaultLayout from "../../components/templates/DefaultLayout"
import CardsSection from "../../components/organisms/CardsSection/CardsSection"
import { useEffect, useState } from "react"
import productData from '../../Pruebas_data/products.json';

import './style.css'

const Home = () => {

  const [products, setProducts] = useState([])

  useEffect(() => {
    //fetch(productData) no se usa el fetch porque no es una API real o url
    //.then(res => res.json())
    //.then(data => setProducts(data.products))
    //.catch(err => console.log(err))
    setProducts(productData.products);
  }, [])

  return (
    <DefaultLayout>
      <CardsSection items={products} title="Últimos productos" subtitle="Novedades primavera 2022" />
      <CardsSection items={[...products].reverse()} highlighted title="Destacados" subtitle="Mejores ofertas" />
      <CardsSection items={products} title="Ofertas" subtitle="Productos rebajados por temporadas" />
    </DefaultLayout>
  )
}

export default Home