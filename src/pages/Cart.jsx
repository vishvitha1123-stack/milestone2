
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal
  } = useCart()

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Start shopping to add products!</p>
        <Link to="/">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart 🛒</h1>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="cart-item-info">
            <h3>{item.title}</h3>
            <p>₹{(item.price * 85).toFixed(2)}</p>

            <button onClick={() => decreaseQuantity(item.id)}>
              -
            </button>

            <span> {item.quantity} </span>

            <button onClick={() => increaseQuantity(item.id)}>
              +
            </button>

            <br />

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ₹{(cartTotal * 85).toFixed(2)}</h2>
    </div>
  )
}

export default Cart
