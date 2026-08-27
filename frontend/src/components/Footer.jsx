function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>📚 BookNest</h2>

          <p>
            Discover your next great read.
            Books for every reader, every interest,
            and every journey.
          </p>
        </div>

        <div className="footer-column">
          <h3>Shop</h3>

          <a href="/books">All Books</a>
          <a href="/bestsellers">Bestsellers</a>
          <a href="/new-arrivals">New Arrivals</a>
          <a href="/categories">Categories</a>
        </div>

        <div className="footer-column">
          <h3>Help</h3>

          <a href="/contact">Contact Us</a>
          <a href="/shipping">Shipping</a>
          <a href="/returns">Returns</a>
          <a href="/faq">FAQ</a>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>

          <a href="/">Instagram</a>
          <a href="/">Facebook</a>
          <a href="/">Twitter</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 BookNest. All rights reserved.
        </p>

        <p>
          Made with ❤️ for book lovers.
        </p>
      </div>

    </footer>
  );
}

export default Footer;