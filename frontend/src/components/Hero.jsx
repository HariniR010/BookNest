import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-small-text">
          WELCOME TO BOOKNEST
        </p>

        <h1>
          Your next
          <br />
          great read
          <br />
          <span>starts here.</span>
        </h1>

        <p className="hero-description">
          Discover stories, ideas and knowledge from
          thousands of books. Your reading journey
          begins with us.
        </p>

        <div className="hero-buttons">

          <Link
            to="/books"
            className="hero-button primary"
          >
            Shop Now →
          </Link>

          <Link
            to="/books"
            className="hero-button secondary"
          >
            Explore Books
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;