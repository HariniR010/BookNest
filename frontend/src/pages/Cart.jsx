import Navbar from "../components/Navbar";
import { useCart } from "../CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  return (
    <>
      <Navbar />

      <main className="cart-page">

        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty 📚</h2>
            <p>Add some books to get started.</p>
          </div>
        ) : (
          <div className="cart-container">

            <div className="cart-items">

              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-image"
                  />

                  <div className="cart-item-info">

                    <h3>{item.title}</h3>

                    <p>{item.author}</p>

                    <strong>₹{item.price}</strong>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-button"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            <div className="cart-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <strong>Free</strong>
              </div>

              <hr />

              <div className="summary-row total">
                <span>Total</span>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>

              <button className="checkout-button">
                Proceed to Checkout
              </button>

            </div>

          </div>
        )}

      </main>
    </>
  );
}

export default Cart;