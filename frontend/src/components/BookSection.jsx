
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

function BookSection() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/books")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        return response.json();
      })
      .then((data) => {
        const bestsellers = data.filter(
          (book) =>
            book.badge &&
            book.badge.trim().toLowerCase() === "bestseller"
        );

        setBooks(bestsellers);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading bestsellers:", error);
        setError("Unable to load bestsellers.");
        setLoading(false);
      });
  }, []);

  return (
    <section className="books-section">

      <div className="books-heading">
        <div>
          <p>POPULAR RIGHT NOW</p>

          <h2>Best Sellers</h2>

          <span>
            Discover books loved by thousands of readers.
          </span>
        </div>

        <button className="view-all-button">
          View All →
        </button>
      </div>

      {loading && (
        <p className="loading-message">
          Loading bestsellers...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {!loading && !error && books.length === 0 && (
        <p className="loading-message">
          No bestselling books available.
        </p>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default BookSection;
