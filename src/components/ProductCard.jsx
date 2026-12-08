
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="product-card">

      <Link
        to={`/product/${product.id}`}
        state={{ product }}
        className="product-link"
      >
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>

      <p>₹{(product.price * 85).toFixed(2)}</p>
      <p>⭐ {product.rating.rate}</p>

      <button
        className="add-btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

    </div>
  )
}

export default ProductCard
