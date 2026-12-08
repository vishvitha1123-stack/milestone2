
import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('')

  // Fetch products and categories
  
useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then(res => {
      if (!res.ok) {
        throw new Error('Products failed')
      }
      return res.json()
    })
    .then(data => {
      setProducts(data)

      const uniqueCategories = [
        ...new Set(data.map(product => product.category))
      ]

      setCategories(uniqueCategories)
      setLoading(false)
    })
    .catch(error => {
      console.error('API Error:', error)
      setError('Unable to load products. Please check your internet connection.')
      setLoading(false)
    })
}, [])

     
  // Search, filter and sort products
  const filteredProducts = products
    .filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(product =>
      category === 'all' || product.category === category
    )
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return 0
    })

  if (loading) return <h2>Loading products...</h2>
  if (error) return <h2>{error}</h2>

  return (
    <div className="home-container">

      <h1>Welcome to ShopEase 💜</h1>
      <p>Your favourite shopping destination!</p>

      {/* Search and Filters */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      {/* Product Display */}
      <div className="product-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found!</p>
        )}

      </div>

    </div>
  )
}

export default Home
