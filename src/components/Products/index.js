import ProductCard from '../ProductCard'
import './index.css'

const Products = props => {
  const {productDetails} = props
  const {name, products} = productDetails
  return (
    <>
      <p className="category-name">{name}</p>
      <ul className="products-list">
        {products.map(eachProduct => (
          <ProductCard key={eachProduct.id} details={eachProduct} />
        ))}
      </ul>
    </>
  )
}
export default Products
