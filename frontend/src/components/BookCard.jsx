import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
function BookCard({ book }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    addToCart(book);
  };

  return (
    <div className="book-card">

      <div className="book-image-container">

        {book.badge && (
          <span className="book-badge">
            {book.badge}
          </span>
        )}

        <img
          src={book.image}
          alt={book.title}
          className="book-image"
        />

       <button
           className="wishlist-button"
           onClick={() => toggleWishlist(book)}
           >
          {isInWishlist(book.id) ? "♥" : "♡"}
        </button>

      </div>

      <div className="book-info">

        <p className="book-category">
          {book.category}
        </p>

        <h3>
           <Link to={`/books/${book.id}`}>
            {book.title}
           </Link>
        </h3>

        <p className="book-author">
          {book.author}
        </p>

        <div className="book-rating">
          ⭐ {book.rating}
          <span> ({book.reviews})</span>
        </div>

        <div className="book-price">
          <strong>₹{book.price}</strong>

          {book.originalPrice && (
            <del>₹{book.originalPrice}</del>
          )}
        </div>

        <button
          className="add-cart-button"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default BookCard;