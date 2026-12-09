import { Link } from '../router'

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-brand">
      <Link className="wordmark footer-mark" to="/" aria-label="LUMI home">lumi<span>.</span></Link>
      <p>Thoughtful care for the skin you live in.</p>
    </div>
    <div className="footer-group">
      <h2>Explore</h2>
      <nav aria-label="Explore LUMI">
        <Link to="/shop">Shop all</Link>
        <Link to="/#approach">Our approach</Link>
      </nav>
    </div>
    <div className="footer-group">
      <h2>Your LUMI</h2>
      <nav aria-label="Your LUMI">
        <Link to="/account">Account</Link>
        <Link to="/wishlist">Saved pieces</Link>
        <Link to="/cart">Your bag</Link>
      </nav>
    </div>
    <p className="footer-note">LUMI is a portfolio storefront. Account services and checkout are not connected.</p>
  </footer>
}
