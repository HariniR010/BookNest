
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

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
        const searchText = query.trim().toLowerCase();

        const results = data.filter((book) =>
          book.title?.toLowerCase().includes(searchText) ||
          book.author?.toLowerCase().includes(searchText) ||
          book.category?.toLowerCase().includes(searchText)
        );

        setBooks(results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error searching books:", error);
        setLoading(false);
      });
  }, [query]);

  return (
    <>
      <Navbar />

      <main className="books-page">

        <div className="books-page-header">
          <p>SEARCH RESULTS</p>

          <h1>
            {query ? `Results for "${query}"` : "Search Books"}
          </h1>

          <p>
            Find books by title, author, or category.
          </p>
        </div>

        {loading ? (
          <p className="books-status">
            Searching...
          </p>
        ) : books.length === 0 ? (
          <p className="books-status">
            No books found for "{query}".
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

export default Search;

