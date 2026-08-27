
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

function NewArrivalsPage() {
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
    <>
      <Navbar />

      <main className="books-page">

        <div className="books-page-header">
          <p>JUST ARRIVED</p>

          <h1>New Arrivals</h1>

          <p>
            Fresh additions to our collection.
          </p>
        </div>

        {loading ? (
          <p className="books-status">
            Loading new arrivals...
          </p>
        ) : books.length === 0 ? (
          <p className="books-status">
            No new arrivals available.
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

export default NewArrivalsPage;

