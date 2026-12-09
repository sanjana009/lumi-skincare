import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes } from './router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ProductCard } from './components/ProductCard'
import { ProductImage } from './components/ProductImage'
import { LumiBrandEnding, LumiExperience } from './components/LumiExperience'
import { products } from './data/products'
import type { Product } from './types'
import './App.css'

type CartLine = { product: Product; quantity: number }
const readSaved = <T,>(key: string, fallback: T): T => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback } catch { return fallback }
}

function App() {
  const [cart, setCart] = useState<CartLine[]>(() => readSaved('lumi-cart', []))
  const [wishlist, setWishlist] = useState<string[]>(() => readSaved('lumi-wishlist', []))
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  useEffect(() => { localStorage.setItem('lumi-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('lumi-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  const addToCart = (product: Product) => setCart((current) => {
    const found = current.find((line) => line.product.id === product.id)
    return found ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { product, quantity: 1 }]
  })
  const toggleWish = (id: string) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => (category === 'All' || product.category === category) && `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    return sort === 'price-low' ? [...filtered].sort((a, b) => a.price - b.price) : sort === 'price-high' ? [...filtered].sort((a, b) => b.price - a.price) : filtered
  }, [category, query, sort])
  return <div className="site-shell"><Header cartCount={cart.reduce((total, line) => total + line.quantity, 0)} />
    <Routes>
      <Route path="/" element={<Home addToCart={addToCart} wishlist={wishlist} toggleWish={toggleWish} />} />
      <Route path="/shop" element={<Shop products={filteredProducts} category={category} setCategory={setCategory} query={query} setQuery={setQuery} sort={sort} setSort={setSort} addToCart={addToCart} wishlist={wishlist} toggleWish={toggleWish} />} />
      <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      <Route path="/wishlist" element={<Wishlist wishlist={wishlist} toggleWish={toggleWish} addToCart={addToCart} />} />
      <Route path="/account" element={<Account />} />
      <Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
    </Routes><Footer /></div>
}

function Home({ addToCart, wishlist, toggleWish }: { addToCart: (p: Product) => void; wishlist: string[]; toggleWish: (id: string) => void }) {
  return <main>
    <LumiExperience />
    <section id="home-collection" className="collection section-wrap" aria-labelledby="home-collection-title">
      <div className="section-heading">
        <div><span className="eyebrow">06 / FIND YOUR RITUAL</span><h2 id="home-collection-title">Objects for<br/><em>your ritual.</em></h2></div>
        <Link className="text-link" to="/shop">Shop all products <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="collection-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} wished={wishlist.includes(product.id)} onWish={toggleWish}/>)}</div>
    </section>
    <LumiBrandEnding />
    <Newsletter/>
  </main>
}

type ShopProps = {
  products: Product[]
  category: string
  setCategory: (value: string) => void
  query: string
  setQuery: (value: string) => void
  sort: string
  setSort: (value: string) => void
  addToCart: (product: Product) => void
  wishlist: string[]
  toggleWish: (id: string) => void
}

function Shop({ products: shown, category, setCategory, query, setQuery, sort, setSort, addToCart, wishlist, toggleWish }: ShopProps) {
  return <main className="page shop-page" aria-labelledby="shop-title">
    <span className="eyebrow">LUMI PRODUCTS</span>
    <h1 id="shop-title">Shop the <em>collection.</em></h1>
    <div className="shop-tools" aria-label="Filter and sort products">
      <div className="filters" aria-label="Filter by category">
        {['All', 'Cleanse', 'Treat', 'Moisturise'].map((item) => <button key={item} type="button" className={category === item ? 'filter active' : 'filter'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <label className="sr-only" htmlFor="product-search">Search products</label>
      <input id="product-search" type="search" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)}/>
      <label className="sr-only" htmlFor="product-sort">Sort products</label>
      <select id="product-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="featured">Featured</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
      </select>
    </div>
    <p className="result-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'product' : 'products'}</p>
    {shown.length ? <div className="product-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} wished={wishlist.includes(product.id)} onWish={toggleWish}/>)}</div> : <p className="empty-state">No products match those filters. Try another search or category.</p>}
  </main>
}

function ProductDetail({ addToCart }: { addToCart: (p: Product) => void }) {
  const id = location.pathname.split('/').pop() ?? ''
  const product = products.find((item) => item.id === id)
  if (!product) return <main className="page"><h1>We couldn't find that product.</h1><Link to="/shop">Browse the collection</Link></main>
  return <main className="product-detail page"><figure className="product-detail__visual"><ProductImage product={product} className="product-detail-image"/><figcaption>THE LUMI FORMULA / {product.size}</figcaption></figure><div className="product-detail__copy"><span className="eyebrow">{product.category} / DAILY CARE</span><h1>{product.name}</h1><p>{product.description}</p><p className="price">${product.price.toFixed(2)}</p><button className="button button-dark" onClick={() => addToCart(product)}>Add to bag <span aria-hidden="true">↗</span></button><p className="product-detail__note">A considered step in a simple, everyday ritual.</p><Link className="product-detail__back" to="/shop">Back to the collection</Link></div></main>
}

function Cart({ cart, setCart }: { cart: CartLine[]; setCart: (fn: (items: CartLine[]) => CartLine[]) => void }) {
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
  return <main className="page cart-page"><span className="eyebrow">YOUR LUMI EDIT / {cart.length.toString().padStart(2, '0')} ITEMS</span><h1>Your <em>bag.</em></h1>{!cart.length ? <p className="empty-state">Your bag is empty. <Link to="/shop">Explore the collection <span aria-hidden="true">↗</span></Link></p> : <div className="cart-layout"><div className="cart-list">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><ProductImage product={product} className="cart-product-image"/><div><span className="eyebrow">{product.category} / {product.size}</span><h2>{product.name}</h2><p>${product.price.toFixed(2)} each</p><div className="quantity"><button aria-label={`Decrease ${product.name} quantity`} onClick={() => setCart((items) => items.flatMap((line) => line.product.id !== product.id ? [line] : line.quantity > 1 ? [{...line, quantity: line.quantity - 1}] : []))}>−</button><span>{quantity}</span><button aria-label={`Increase ${product.name} quantity`} onClick={() => setCart((items) => items.map((line) => line.product.id === product.id ? {...line, quantity: line.quantity + 1} : line))}>+</button></div><button className="remove-button" onClick={() => setCart((items) => items.filter((line) => line.product.id !== product.id))}>Remove</button></div><strong>${(product.price * quantity).toFixed(2)}</strong></div>)}</div><aside className="subtotal" aria-label="Order summary"><span>Order summary</span><strong>${subtotal.toFixed(2)}</strong><small>Shipping and taxes are not included.</small><p className="checkout-note">Checkout is a demo and will not place an order.</p><button className="button button-dark" disabled>Checkout unavailable</button></aside></div>}</main>
}

function Wishlist({ wishlist, toggleWish, addToCart }: { wishlist: string[]; toggleWish: (id: string) => void; addToCart: (p: Product) => void }) { const saved = products.filter((p) => wishlist.includes(p.id)); return <main className="page"><span className="eyebrow">SAVED FOR LATER</span><h1>Your <em>favourites.</em></h1>{saved.length ? <div className="product-grid">{saved.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} wished onWish={toggleWish}/>)}</div> : <p className="empty-state">Nothing saved just yet. <Link to="/shop">Find something you love ↗</Link></p>}</main> }
function Account() { return <main className="account page"><span className="eyebrow">YOUR LUMI ACCOUNT</span><h1>Account <em>access.</em></h1><p>Sign-in, registration and order history are not connected in this portfolio demo.</p><Link className="button button-dark" to="/shop">Browse the collection</Link></main> }
function Newsletter() { const [email, setEmail] = useState(''); const [done, setDone] = useState(false); return <section className="newsletter"><span className="eyebrow">NOTES FROM LUMI</span><h2>A little more <em>room to breathe.</em></h2><p>New products and occasional notes on skin and ritual.</p><form onSubmit={(event) => { event.preventDefault(); setDone(true) }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} disabled={done}/><button aria-label="Join the newsletter" disabled={done}>{done ? 'Received' : 'Join the list ↗'}</button></form><small role="status">{done ? 'Thank you. This demo does not send or store email addresses.' : 'Newsletter signup is a local demo only.'}</small></section> }

export default App
