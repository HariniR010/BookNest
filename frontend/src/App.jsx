
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import BestSellers from "./pages/BestSellers";
import NewArrivalsPage from "./pages/NewArrivalsPage";
import Wishlist from "./pages/Wishlist";
import Search from "./pages/Search";

import { CartProvider } from "./CartContext";
import { WishlistProvider } from "./WishlistContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/books" element={<Books />} />

            <Route
              path="/books/bestsellers"
              element={<BestSellers />}
            />

            <Route
              path="/books/new-arrivals"
              element={<NewArrivalsPage />}
            />

            <Route
              path="/books/:id"
              element={<BookDetails />}
            />

            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/search" element={<Search />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;

