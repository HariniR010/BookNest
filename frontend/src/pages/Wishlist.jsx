
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import { useWishlist } from "../WishlistContext";

function Wishlist() {
  const { wishlistItems } = useWishlist();

  return (
    <>
      <Navbar />

      <main className="books-page">

        <div className="books-page-header">
          <p>YOUR FAVORITES</p>
          <h1>My Wishlist</h1>
          <p>Books you've saved for later.</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your wishlist is empty ❤️</h2>
            <p>Click the ♡ button on a book to save it here.</p>
          </div>
        ) : (
          <div className="books-page-grid">
            {wishlistItems.map((book) => (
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

export default Wishlist;

