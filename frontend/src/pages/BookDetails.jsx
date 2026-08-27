
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../CartContext";

function BookDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:8080/api/books/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Book not found");
        }

        return response.json();
      })
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load book details.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="simple-page">
          <p>Loading book...</p>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <main className="simple-page">
          <h1>{error}</h1>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="book-details-page">
        <div className="book-details-image">
          <img
            src={book.image}
            alt={book.title}
          />
        </div>

        <div className="book-details-info">
          <p className="book-category">
            {book.category}
          </p>

          <h1>{book.title}</h1>

          <p className="book-details-author">
            by {book.author}
          </p>

          <div className="book-rating">
            ⭐ {book.rating}
            <span> ({book.reviews} reviews)</span>
          </div>

          <div className="book-details-price">
            <strong>₹{book.price}</strong>

            {book.originalPrice && (
              <del>₹{book.originalPrice}</del>
            )}
          </div>

          <p className="book-description">
            {book.description}
          </p>

          <button
            className="add-cart-button"
            onClick={() => addToCart(book)}
          >
            Add to Cart
          </button>
        </div>
      </main>
    </>
  );
}

export default BookDetails;
