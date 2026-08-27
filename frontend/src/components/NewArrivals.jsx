import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { Link } from "react-router-dom";


function NewArrivals() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/books")
      .then((response) => response.json())
      .then((data) => {
        const newBooks = data.filter(
            (book) =>
             book.badge &&
             book.badge.trim().toLowerCase() === "new"
        );

        setBooks(newBooks);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading new arrivals:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="books-section new-arrivals">

      <div className="books-heading">
        <div>
          <p>JUST ARRIVED</p>

          <h2>New Arrivals</h2>

          <span>
            Fresh additions to our collection.
          </span>
        </div>

        <Link to="/books/new-arrivals" className="view-all-button">
           View All →
        </Link>
      </div>

      {loading ? (
        <p className="loading-message">
          Loading new arrivals...
        </p>
      ) : (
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

export default NewArrivals;