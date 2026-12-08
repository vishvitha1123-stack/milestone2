
import { useLocation, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductDetails() {
  const { id } = useParams()
  const location = useLocation()
  const { addToCart } = useCart()

  const product = location.state?.product

  if (!product || String(product.id) !== id) {
    return (
      <div className="details-container">
        <h2>Product details are unavailable.</h2>
        <p>Please return to Home and select the product again.</p>
      </div>
    )
  }

  return (
    <div className="details-container">

      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>₹{(product.price * 85).toFixed(2)}</h2>

        <p>Category: {product.category}</p>

        <p>
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>

    </div>
  )
}

export default ProductDetails
