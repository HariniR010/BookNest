import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/books")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load books");
        }

        return response.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load books.");
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />

      <main className="books-page">

        <div className="books-page-header">
          <h1>All Books</h1>

          <p>
            Explore our complete collection of books.
          </p>
        </div>

        {loading && (
          <p className="books-status">
            Loading books...
          </p>
        )}

        {error && (
          <p className="books-status error">
            {error}
          </p>
        )}

        {!loading && !error && books.length === 0 && (
          <p className="books-status">
            No books available.
          </p>
        )}

        {!loading && !error && books.length > 0 && (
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

export default Books;