
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

function BestSellers() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />

      <main className="books-page">

        <div className="books-page-header">
          <p>POPULAR RIGHT NOW</p>

          <h1>Best Sellers</h1>

          <p>
            Discover books loved by thousands of readers.
          </p>
        </div>

        {loading ? (
          <p className="books-status">
            Loading bestsellers...
          </p>
        ) : books.length === 0 ? (
          <p className="books-status">
            No bestselling books available.
          </p>
        ) : (
          <div className="books-page-grid">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>
        )}

      </main>
    </>
  );
}

export default BestSellers;

