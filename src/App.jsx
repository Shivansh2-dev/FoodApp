import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, CreditCard, Heart, Leaf, MapPin, Menu, Minus, Plus, Search, ShoppingBag, Star, Trash2, X } from 'lucide-react'
import './App.css'

const foodItems = [
  { id: 1, name: 'Truffle mushroom flatbread', restaurant: 'Olive & Thyme', price: 14.5, rating: 4.8, time: '20–25 min', type: 'Veg', tag: 'Bestseller', image: 'photo-1579751626657-72bc17010498' },
  { id: 2, name: 'Crispy chicken bao', restaurant: 'Little Lantern', price: 12, rating: 4.9, time: '15–20 min', type: 'Non-veg', tag: 'Top rated', image: 'photo-1562967914-608f82629710' },
  { id: 3, name: 'Green goddess grain bowl', restaurant: 'Good Roots', price: 13.5, rating: 4.7, time: '15–20 min', type: 'Veg', tag: 'Fresh pick', image: 'photo-1512621776951-a57141f2eefd' },
  { id: 4, name: 'Spicy miso ramen', restaurant: 'Ramen House', price: 16, rating: 4.9, time: '25–30 min', type: 'Non-veg', tag: 'Fan favorite', image: 'photo-1569718212165-3a8278d5f624' },
  { id: 5, name: 'Burrata heirloom toast', restaurant: 'Sunday Table', price: 11.5, rating: 4.6, time: '10–15 min', type: 'Veg', tag: 'New', image: 'photo-1525351484163-7529414344d8' },
  { id: 6, name: 'Charred lemon salmon', restaurant: 'Coastline Kitchen', price: 19, rating: 4.8, time: '20–25 min', type: 'Non-veg', tag: 'Chef’s pick', image: 'photo-1519708227418-c8fd9a32b7a2' },
]

const slides = [
  { eyebrow: 'YOUR TABLE, DELIVERED', title: 'A little joy,\nin every bite.', copy: 'Good food has a way of bringing everything together. Find your new favorite, just around the corner.', image: 'photo-1498837167922-ddd27525d352', color: 'coral', label: 'The Sunday spread' },
  { eyebrow: 'FRESH FROM THE KITCHEN', title: 'Meet your\nnew comfort food.', copy: 'Slow mornings, long lunches, and the kind of dishes you’ll think about tomorrow.', image: 'photo-1547592180-85f173990554', color: 'green', label: 'A greener kind of good' },
  { eyebrow: 'MADE FOR SHARING', title: 'Something\ndelicious is close.', copy: 'Local kitchens, lovely ingredients, and a table that’s always open.', image: 'photo-1540189549336-e6e99c3679fe', color: 'gold', label: 'Good things grow here' },
]

const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function App() {
  const [page, setPage] = useState('Home')
  const [slide, setSlide] = useState(0)
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(window.localStorage.getItem('savor-cart') ?? '[]')
      return Array.isArray(savedCart) ? savedCart.filter((item) => foodItems.some((food) => food.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : []
    } catch {
      return []
    }
  })
  const [mobileMenu, setMobileMenu] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  useEffect(() => {
    window.localStorage.setItem('savor-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [])

  const navigate = (nextPage) => {
    setPage(nextPage)
    setMobileMenu(false)
    setAuthMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const changeSlide = (direction) => setSlide((current) => (current + direction + slides.length) % slides.length)
  const addToCart = (foodId) => setCart((items) => {
    const existing = items.find((item) => item.id === foodId)
    return existing
      ? items.map((item) => item.id === foodId ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { id: foodId, quantity: 1 }]
  })
  const updateCartQuantity = (foodId, quantity) => setCart((items) => quantity < 1
    ? items.filter((item) => item.id !== foodId)
    : items.map((item) => item.id === foodId ? { ...item, quantity } : item))
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const placeOrder = (event) => {
    event.preventDefault()
    setOrderNumber(String(Date.now()).slice(-6))
    setOrderPlaced(true)
    setCheckout(false)
    setCart([])
  }
  const visibleFoods = foodItems.filter((food) => {
    const matchesPage = page === 'Veg' ? food.type === 'Veg' : page === 'Non-veg' ? food.type === 'Non-veg' : true
    const query = search.trim().toLowerCase()
    return matchesPage && (!query || `${food.name} ${food.restaurant} ${food.type}`.toLowerCase().includes(query))
  })

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <button className="brand" type="button" onClick={() => navigate('Home')} aria-label="Savor home">
            <span className="brand-mark"><span /></span><span className="brand-name">savor<span>.</span></span>
          </button>
          <div className="delivery-location"><MapPin size={16} strokeWidth={2.2} /><span>Delivering to</span><strong>Brooklyn, NY</strong><ChevronDown size={14} /></div>
          <button className="mobile-menu-toggle" type="button" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? 'Close menu' : 'Open menu'}>{mobileMenu ? <X /> : <Menu />}</button>
          <nav className={`main-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Main navigation">
            <button type="button" className={`nav-link ${page === 'Home' ? 'active' : ''}`} onClick={() => navigate('Home')}>Home</button>
            <div className="foods-nav-wrap">
              <button type="button" className={`nav-link foods-link ${['Foods', 'Veg', 'Non-veg'].includes(page) ? 'active' : ''}`} onClick={() => navigate('Foods')}>Foods <ChevronDown size={14} /></button>
              <div className="foods-dropdown"><button type="button" onClick={() => navigate('Foods')}>All foods</button><button type="button" onClick={() => navigate('Veg')}><Leaf size={14} /> Veg</button><button type="button" onClick={() => navigate('Non-veg')}>Non-veg</button></div>
            </div>
            <div className="nav-auth-mobile"><button type="button" onClick={() => navigate('Login')}>Log in</button><button type="button" onClick={() => navigate('Signup')}>Sign up</button></div>
          </nav>
          <div className="header-actions">
            <button type="button" className="login-link" onClick={() => navigate('Login')}>Log in</button>
            <button type="button" className="signup-button" onClick={() => navigate('Signup')}>Sign up</button>
            <button type="button" className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={19} /><span>{cartCount}</span></button>
          </div>
        </div>
      </header>

      {page === 'Home' && <HomePage slide={slide} changeSlide={changeSlide} setSlide={setSlide} navigate={navigate} cart={cart} addToCart={addToCart} updateCartQuantity={updateCartQuantity} />}
      {['Foods', 'Veg', 'Non-veg'].includes(page) && <FoodsPage page={page} navigate={navigate} foods={visibleFoods} search={search} setSearch={setSearch} cart={cart} addToCart={addToCart} updateCartQuantity={updateCartQuantity} />}
      {['Login', 'Signup'].includes(page) && <AuthPage mode={page} navigate={navigate} message={authMessage} setMessage={setAuthMessage} />}
      <Footer navigate={navigate} />
      {cartOpen && <CartDrawer cart={cart} updateCartQuantity={updateCartQuantity} checkout={checkout} setCheckout={setCheckout} orderPlaced={orderPlaced} orderNumber={orderNumber} onClose={() => { setCartOpen(false); setCheckout(false); setOrderPlaced(false) }} onSubmit={placeOrder} navigate={navigate} />}
    </div>
  )
}

function HomePage({ slide, changeSlide, setSlide, navigate, cart, addToCart, updateCartQuantity }) {
  const currentSlide = slides[slide]
  return <main>
    <section className={`hero-carousel slide-${currentSlide.color}`} aria-label="Featured food">
      <div className="hero-copy" key={currentSlide.title}>
        <span className="eyebrow"><span />{currentSlide.eyebrow}</span>
        <h1>{currentSlide.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
        <p>{currentSlide.copy}</p>
        <button type="button" className="primary-button" onClick={() => navigate('Foods')}>Explore the menu <ArrowRight size={17} /></button>
        <div className="hero-controls"><button type="button" onClick={() => changeSlide(-1)} aria-label="Previous slide"><ArrowLeft size={17} /></button><div className="slide-dots">{slides.map((item, index) => <button key={item.title} type="button" className={index === slide ? 'selected' : ''} onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div><button type="button" onClick={() => changeSlide(1)} aria-label="Next slide"><ArrowRight size={17} /></button><span className="slide-count">0{slide + 1} <i>/</i> 0{slides.length}</span></div>
      </div>
      <div className="hero-image-wrap" key={currentSlide.image}><img src={imageUrl(currentSlide.image, 1400)} alt={currentSlide.label} /><div className="image-caption"><span className="caption-spark">✳</span><span><b>{currentSlide.label}</b><small>Thoughtfully made, locally loved</small></span><ArrowDown size={17} /></div><div className="hero-image-note">GOOD FOOD, GOOD MOOD</div></div>
      <div className="hero-side-note">MADE WITH A LITTLE MORE LOVE</div>
    </section>
    <section className="promise-strip"><div><span className="promise-icon"><Clock3 size={18} /></span><span><b>At your door in a dash</b><small>Real-time delivery, always</small></span></div><div><span className="promise-icon"><Leaf size={18} /></span><span><b>Good ingredients, full stop</b><small>Picked fresh from local kitchens</small></span></div><div><span className="promise-icon"><Heart size={18} /></span><span><b>Made for your kind of day</b><small>Comfort food to bright bites</small></span></div></section>
    <section className="home-food-section content-width"><SectionHeading eyebrow="A FEW THINGS WE LOVE" title="Good things, on the menu." action="See all foods" onAction={() => navigate('Foods')} /><FoodGrid foods={foodItems.slice(0, 3)} cart={cart} addToCart={addToCart} updateCartQuantity={updateCartQuantity} /></section>
    <section className="home-note content-width"><span className="note-label">THE SAVOR WAY</span><p>More than a meal.<br /><em>A small bright spot in your day.</em></p><button type="button" onClick={() => navigate('Foods')}>Find your next favorite <ArrowRight size={16} /></button></section>
  </main>
}

function FoodsPage({ page, navigate, foods, search, setSearch, cart, addToCart, updateCartQuantity }) {
  const title = page === 'Veg' ? 'A little greener.' : page === 'Non-veg' ? 'For the love of a good bite.' : 'Find your kind of delicious.'
  const description = page === 'Veg' ? 'Fresh, colorful, and full of the good stuff.' : page === 'Non-veg' ? 'Slow-cooked comforts and freshly made favorites.' : 'Thoughtful food from the kitchens just around you.'
  return <main className="foods-page content-width"><div className="page-kicker"><span>GOOD FOOD, FOUND</span><span className="kicker-line" /></div><div className="foods-heading"><div><h1>{title}</h1><p>{description}</p></div><div className="search-field"><Search size={18} /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes or kitchens" aria-label="Search dishes or kitchens" />{search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}</div></div>
    <div className="category-tabs" aria-label="Food categories"><button type="button" className={page === 'Foods' ? 'selected' : ''} onClick={() => navigate('Foods')}>Everything <span>06</span></button><button type="button" className={page === 'Veg' ? 'selected' : ''} onClick={() => navigate('Veg')}><i className="veg-dot" /> Veg <span>03</span></button><button type="button" className={page === 'Non-veg' ? 'selected' : ''} onClick={() => navigate('Non-veg')}><i className="nonveg-dot" /> Non-veg <span>03</span></button></div>
    {foods.length ? <FoodGrid foods={foods} cart={cart} addToCart={addToCart} updateCartQuantity={updateCartQuantity} /> : <div className="empty-results"><Search size={22} /><h2>No dishes found</h2><p>Try a different search or browse another category.</p></div>}
    <div className="local-callout"><span className="callout-stamp">✳</span><div><b>Good things are growing nearby.</b><p>Every order supports a neighborhood kitchen.</p></div><span className="local-count">03 <small>LOCAL FAVORITES</small></span></div>
  </main>
}

function SectionHeading({ eyebrow, title, action, onAction }) {
  return <div className="section-heading"><div><span className="eyebrow-text">{eyebrow}</span><h2>{title}</h2></div><button type="button" onClick={onAction}>{action}<ArrowRight size={16} /></button></div>
}

function FoodGrid({ foods, cart, addToCart, updateCartQuantity }) {
  return <div className="food-grid">{foods.map((food, index) => {
    const quantity = cart.find((item) => item.id === food.id)?.quantity ?? 0
    return <article className="food-card" key={food.id} style={{ '--card-index': index }}><div className="food-photo"><img src={imageUrl(food.image, 740)} alt={food.name} loading="lazy" /><span className="food-tag">{food.tag}</span><span className={`food-type-mark ${food.type === 'Veg' ? 'veg-dot' : 'nonveg-dot'}`} aria-label={food.type} /></div><div className="food-card-info"><div className="food-title-row"><h3>{food.name}</h3><span className="food-rating"><Star size={13} fill="currentColor" />{food.rating}</span></div><div className="restaurant-name">{food.restaurant}</div><div className="food-meta"><span>${food.price.toFixed(2)}</span><i /><span><Clock3 size={13} />{food.time}</span><div className="quantity-control">{quantity > 0 ? <><button type="button" onClick={() => updateCartQuantity(food.id, quantity - 1)} aria-label={`Remove one ${food.name}`}><Minus size={13} /></button><span>{quantity}</span><button type="button" onClick={() => addToCart(food.id)} aria-label={`Add one ${food.name}`}><Plus size={13} /></button></> : <button className="add-item-button" type="button" onClick={() => addToCart(food.id)}><Plus size={14} /> Add</button>}</div></div></div></article>
  })}</div>
}

function CartDrawer({ cart, updateCartQuantity, checkout, setCheckout, orderPlaced, orderNumber, onClose, onSubmit, navigate }) {
  const lines = cart.map((item) => ({ ...foodItems.find((food) => food.id === item.id), quantity: item.quantity }))
  const subtotal = lines.reduce((total, item) => total + item.price * item.quantity, 0)
  const delivery = subtotal === 0 || subtotal >= 30 ? 0 : 2.5
  const service = subtotal > 0 ? 1.25 : 0
  const tax = subtotal * 0.08
  const total = subtotal + delivery + service + tax

  return <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="cart-panel-header"><div><span className="eyebrow-text">SAVOR, AT YOUR DOOR</span><h2 id="cart-title">{orderPlaced ? 'Order received' : checkout ? 'Delivery details' : 'Your bag'}</h2></div><button type="button" className="cart-close" onClick={onClose} aria-label="Close bag"><X size={20} /></button></div>
      {orderPlaced ? <div className="order-success"><span className="success-check"><Check size={28} /></span><span className="eyebrow-text">THANK YOU FOR YOUR ORDER</span><h3>Something delicious is on its way.</h3><p>Your order <strong>#{orderNumber}</strong> is confirmed. Your kitchen is getting started.</p><div className="order-progress"><span className="progress-step active"><i />Confirmed</span><span className="progress-line" /><span className="progress-step"><i />Preparing</span><span className="progress-line" /><span className="progress-step"><i />On the way</span></div><button type="button" className="primary-button" onClick={onClose}>Continue browsing <ArrowRight size={17} /></button></div> : checkout ? <form className="checkout-form" onSubmit={onSubmit}>
        <button type="button" className="back-to-bag" onClick={() => setCheckout(false)}><ArrowLeft size={15} /> Back to your bag</button>
        <p className="checkout-section-title">Where should we bring it?</p>
        <div className="checkout-grid"><label className="checkout-field">Full name<input type="text" name="name" autoComplete="name" placeholder="Alex Morgan" required /></label><label className="checkout-field">Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="(555) 123-4567" required /></label><label className="checkout-field full-width">Street address<input type="text" name="address" autoComplete="street-address" placeholder="123 Berry Street" required /></label><label className="checkout-field">Apartment, suite<input type="text" name="unit" placeholder="Optional" /></label><label className="checkout-field">Delivery notes<input type="text" name="notes" placeholder="Door code, etc." /></label></div>
        <p className="checkout-section-title payment-title">Payment method</p>
        <label className="payment-option"><input type="radio" name="payment" value="card" defaultChecked /><CreditCard size={17} /><span>Credit or debit card</span><small>••••</small></label>
        <label className="payment-option"><input type="radio" name="payment" value="cash" /><span className="cash-icon">$</span><span>Cash on delivery</span></label>
        <div className="checkout-total"><span>Total to pay</span><strong>${total.toFixed(2)}</strong></div>
        <button type="submit" className="primary-button checkout-submit">Place order <ArrowRight size={17} /></button>
        <p className="checkout-disclaimer">Demo checkout: no payment will be charged.</p>
      </form> : <>
        {lines.length ? <><div className="cart-items">{lines.map((item) => <article className="cart-line" key={item.id}><img src={imageUrl(item.image, 220)} alt="" /><div className="cart-line-info"><b>{item.name}</b><span>{item.restaurant}</span><strong>${(item.price * item.quantity).toFixed(2)}</strong><div className="quantity-control cart-quantity"><button type="button" onClick={() => updateCartQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}><Minus size={13} /></button><span>{item.quantity}</span><button type="button" onClick={() => updateCartQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}><Plus size={13} /></button></div></div><button type="button" className="remove-line" onClick={() => updateCartQuantity(item.id, 0)} aria-label={`Remove ${item.name} from bag`}><Trash2 size={16} /></button></article>)}</div><div className="cart-summary"><p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p><p><span>Delivery fee{subtotal >= 30 && <small> · free over $30</small>}</span><strong>{delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</strong></p><p><span>Service fee</span><strong>${service.toFixed(2)}</strong></p><p><span>Estimated tax</span><strong>${tax.toFixed(2)}</strong></p><div className="cart-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button type="button" className="primary-button checkout-submit" onClick={() => setCheckout(true)}>Continue to checkout <ArrowRight size={17} /></button><button type="button" className="continue-shopping" onClick={() => { onClose(); navigate('Foods') }}>Continue browsing</button></div></> : <div className="empty-bag"><ShoppingBag size={30} /><h3>Your bag is taking a little break.</h3><p>Add something lovely from the menu and it’ll show up here.</p><button type="button" className="primary-button" onClick={() => { onClose(); navigate('Foods') }}>Explore foods <ArrowRight size={17} /></button></div>}
      </>}
    </section>
  </div>
}

function AuthPage({ mode, navigate, message, setMessage }) {
  const isSignup = mode === 'Signup'
  const submitForm = (event) => { event.preventDefault(); setMessage(isSignup ? 'Your account is ready to get started.' : 'You’re all set. Welcome back!') }
  return <main className="auth-page"><div className="auth-visual"><img src={imageUrl('photo-1490645935967-10de6ba17061', 1100)} alt="A colorful table of fresh food" /><div className="auth-visual-copy"><span className="eyebrow"><span />A SEAT AT OUR TABLE</span><p>Come hungry.<br /><em>Leave happy.</em></p><small>Good food is better when it finds you.</small></div><span className="auth-image-credit">FRESHLY MADE, CLOSE TO HOME</span></div><div className="auth-form-side"><div className="auth-form-wrap"><span className="eyebrow-text">{isSignup ? 'YOUR NEXT FAVORITE IS WAITING' : 'GOOD TO HAVE YOU BACK'}</span><h1>{isSignup ? 'Make yourself at home.' : 'Welcome back.'}</h1><p className="auth-intro">{isSignup ? 'Create an account and let the good meals find you.' : 'Sign in to pick up right where you left off.'}</p><form className="auth-form" onSubmit={submitForm}>{isSignup && <div className="mb-3"><label className="form-label" htmlFor="full-name">Your name</label><input className="form-control" id="full-name" type="text" placeholder="Alex Morgan" autoComplete="name" required /></div>}<div className="mb-3"><label className="form-label" htmlFor="email-address">Email address</label><input className="form-control" id="email-address" type="email" placeholder="you@example.com" autoComplete="email" required /></div><div className="mb-3"><label className="form-label" htmlFor="password">Password</label><input className="form-control" id="password" type="password" placeholder="At least 8 characters" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength="8" required /></div>{message && <div className="auth-success" role="status"><Check size={16} />{message}</div>}<button className="btn btn-primary auth-submit" type="submit">{isSignup ? 'Create account' : 'Log in'} <ArrowRight size={17} /></button><div className="auth-divider"><span>OR</span></div><button className="btn btn-outline-secondary email-button" type="button" onClick={() => setMessage('Email sign-in is ready to connect to your account provider.')}>Continue with email</button></form><p className="auth-switch">{isSignup ? 'Already have an account?' : 'New around here?'} <button type="button" onClick={() => navigate(isSignup ? 'Login' : 'Signup')}>{isSignup ? 'Log in' : 'Create an account'}</button></p><p className="auth-terms">By continuing, you agree to our Terms of Service and Privacy Policy.</p></div></div></main>
}

function Footer({ navigate }) {
  return <footer className="site-footer"><div className="footer-top"><button className="brand footer-brand" type="button" onClick={() => navigate('Home')}><span className="brand-mark"><span /></span><span className="brand-name">savor<span>.</span></span></button><p>Good food, found close to home.</p><div className="footer-links"><button type="button" onClick={() => navigate('Foods')}>Explore foods</button><button type="button" onClick={() => navigate('Veg')}>Veg</button><button type="button" onClick={() => navigate('Non-veg')}>Non-veg</button><button type="button" onClick={() => navigate('Signup')}>Join savor</button></div></div><div className="footer-bottom"><span>© 2025 Savor Foods. Made for the everyday good.</span><span>GOOD FOOD. GOOD MOOD.</span></div></footer>
}

export default App
