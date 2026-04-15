import { useState } from 'react'
import './index.css'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])

  const categories = [
    { id: 1, name: 'Living Room', image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=400' },
    { id: 2, name: 'Bedroom', image: 'https://images.unsplash.com/photo-1505693416388-b0346ef414b9?w=400' },
    { id: 3, name: 'Dining Room', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400' },
    { id: 4, name: 'Office', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400' },
  ]

  const products = [
    { id: 1, name: 'Modern Sofa', price: 1299, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400' },
    { id: 2, name: 'Oak Dining Table', price: 899, image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=400' },
    { id: 3, name: 'Leather Armchair', price: 649, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400' },
    { id: 4, name: 'Queen Bed Frame', price: 1099, image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400' },
    { id: 5, name: 'Bookshelf', price: 349, image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400' },
    { id: 6, name: 'Coffee Table', price: 299, image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400' },
    { id: 7, name: 'Office Desk', price: 549, image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400' },
    { id: 8, name: 'Accent Chair', price: 449, image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400' },
  ]

  const features = [
    { icon: '🚚', title: 'Free Shipping', description: 'Free delivery on orders over $500' },
    { icon: '🛡️', title: '5 Year Warranty', description: 'Extended warranty on all furniture' },
    { icon: '♻️', title: 'Eco-Friendly', description: 'Sustainable materials and practices' },
    { icon: '💳', title: 'Secure Payment', description: '100% secure payment processing' },
  ]

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">🪑 ComfortHome</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="cart-icon" onClick={() => setCartOpen(true)}>
          🛒
          {getTotalItems() > 0 && (
            <span className="cart-count">{getTotalItems()}</span>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Transform Your Space</h1>
          <p>Discover premium furniture crafted for comfort and style. Create the home of your dreams with our curated collection.</p>
          <a href="#products" className="btn btn-primary">Shop Now</a>
          <a href="#about" className="btn btn-secondary">Learn More</a>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories" id="categories">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Find the perfect pieces for every room in your home</p>
        <div className="category-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <img src={category.image} alt={category.name} />
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="section products" id="products">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">Handpicked favorites from our collection</p>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <div className="product-actions">
                  <button 
                    className="btn-add-to-cart"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button className="btn-view-details">Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">We're committed to providing the best shopping experience</p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="section about" id="about">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600" alt="Our Showroom" />
        </div>
        <div className="about-content">
          <h2>About ComfortHome</h2>
          <p>Founded in 2010, ComfortHome has been dedicated to bringing exceptional quality furniture to homes across the country. We believe that great furniture should be both beautiful and functional.</p>
          <p>Our team of expert designers and craftsmen work tirelessly to create pieces that stand the test of time. We source sustainable materials and employ ethical manufacturing practices to ensure that every piece meets our high standards.</p>
          <p>Whether you're furnishing a new home or refreshing your current space, we're here to help you create a environment you'll love coming home to.</p>
          <a href="#contact" className="btn btn-primary">Get in Touch</a>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact" id="contact">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">We'd love to hear from you</p>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <div className="contact-item">
              <span>📍</span>
              <p>123 Furniture Lane, Design City, DC 12345</p>
            </div>
            <div className="contact-item">
              <span>📞</span>
              <p>(555) 123-4567</p>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <p>hello@comforthome.com</p>
            </div>
            <div className="contact-item">
              <span>🕐</span>
              <p>Mon-Sat: 9AM - 8PM, Sun: 10AM - 6PM</p>
            </div>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Phone Number" />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-section">
            <h4>ComfortHome</h4>
            <p>Creating beautiful spaces since 2010. Quality furniture for modern living.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Track Order</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Pinterest</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 ComfortHome. All rights reserved.</p>
        </div>
      </footer>

      {/* Cart Modal */}
      {cartOpen && (
        <div className="modal-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-modal" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="close-cart" onClick={() => setCartOpen(false)}>×</button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <button className="btn btn-primary" onClick={() => setCartOpen(false)}>Continue Shopping</button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>${item.price} × {item.quantity}</p>
                      </div>
                      <button 
                        className="cart-item-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  Total: ${getTotalPrice()}
                </div>
                <button className="btn-checkout">Proceed to Checkout</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default App
