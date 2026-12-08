
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopEase 💜
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart 🛒 <span>{cartCount}</span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
