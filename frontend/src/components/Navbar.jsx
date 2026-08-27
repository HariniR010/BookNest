import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  const savedUser = localStorage.getItem("booknest-user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const handleSearch = (event) => {
    event.preventDefault();

    const search = searchText.trim();

    if (search) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
      setSearchOpen(false);
      setSearchText("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("booknest-user");
    setProfileOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        📚 BookNest
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/books">
          Books
        </Link>

        <Link to="/books/bestsellers">
          Bestsellers
        </Link>

        <Link to="/books/new-arrivals">
          New Arrivals
        </Link>
      </div>

      <div className="nav-actions">

        {searchOpen && (
          <form
            className="search-form"
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Search books..."
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
              autoFocus
            />

            <button type="submit">
              🔍
            </button>
          </form>
        )}

        {!searchOpen && (
          <button
            className="nav-icon-button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            🔍
          </button>
        )}

        <Link to="/wishlist">
          ♡
        </Link>

        <Link to="/cart">
          🛒
        </Link>

        {/* USER */}
        {user ? (
          <div className="profile-wrapper">

            <button
              className="profile-button"
              onClick={() =>
                setProfileOpen(!profileOpen)
              }
            >
              {user.name}
              <span className="profile-arrow">
                {profileOpen ? "▲" : "▼"}
              </span>
            </button>

            {profileOpen && (
              <div className="profile-dropdown">

                <div className="profile-header">
                  <div className="profile-avatar">
                    {user.name
                      ? user.name.charAt(0).toUpperCase()
                      : "U"}
                  </div>

                  <div>
                    <h3>{user.name}</h3>
                    <p>BookNest Member</p>
                  </div>
                </div>

                <div className="profile-details">

                  <div className="profile-detail">
                    <span>Name</span>
                    <strong>{user.name}</strong>
                  </div>

                  <div className="profile-detail">
                    <span>Email</span>
                    <strong>{user.email}</strong>
                  </div>

                </div>

                <button
                  className="logout-button"
                  onClick={handleLogout}
                >
                  🚪 Logout
                </button>

              </div>
            )}

          </div>
        ) : (
          <Link to="/login">
            👤
          </Link>
        )}

      </div>

    </nav>
  );
}

export default Navbar;