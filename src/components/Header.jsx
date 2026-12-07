function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#top" className="logo">
          Discover <span>Palamós</span>
        </a>

        <nav className="nav-links">
          <a href="#about">Overview</a>
          <a href="#multimedia">Gallery</a>
          <a href="#activities">Activities</a>
          <a href="#trip-cart" className="cart-link">
            My Trip ({cartCount})
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;