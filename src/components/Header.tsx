import { useState } from 'react'
import { Link, NavLink } from '../router'

export function Header({ cartCount }: { cartCount: number }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return <><header className="site-header"><button className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? '×' : '☰'}</button><nav className="nav-left" aria-label="Main navigation"><NavLink to="/shop">Shop</NavLink><Link to="/#approach">Our approach</Link></nav><Link className="wordmark" to="/" aria-label="LUMI home">lumi<span>.</span></Link><nav className="nav-right" aria-label="Your account and bag"><Link to="/account">Account</Link><Link to="/wishlist">Saved</Link><Link to="/cart">Bag <span className="bag-count">{cartCount}</span></Link></nav></header><nav id="mobile-navigation" className={`mobile-drawer${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}><NavLink to="/shop" onClick={closeMenu}>Shop the collection</NavLink><Link to="/#approach" onClick={closeMenu}>Our approach</Link><NavLink to="/wishlist" onClick={closeMenu}>Saved pieces</NavLink><NavLink to="/account" onClick={closeMenu}>Account</NavLink><NavLink to="/cart" onClick={closeMenu}>Your bag</NavLink></nav></>
}
