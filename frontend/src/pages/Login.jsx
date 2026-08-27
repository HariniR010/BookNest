import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      localStorage.setItem(
        "booknest-user",
        JSON.stringify(data)
      );

      navigate("/");
    } catch (error) {
      console.error(error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="login-page">

        <div className="login-container">

          <div className="login-welcome">

            <div className="login-logo">
              📚
            </div>

            <p className="login-small-text">
              WELCOME BACK TO BOOKNEST
            </p>

            <h1>
              Your next
              <br />
              great read
              <br />
              starts here.
            </h1>

            <p>
              Discover stories, ideas and knowledge from
              thousands of books. Your reading journey
              begins with us.
            </p>

            <div className="login-books">
              📖 &nbsp; 📚 &nbsp; 📕
            </div>

          </div>

          <div className="login-card">

            <div className="login-header">
              <h2>Welcome Back 👋</h2>

              <p>
                Sign in to continue to BookNest
              </p>
            </div>

            {error && (
              <p className="auth-error">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>

              <div className="login-field">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                />
              </div>

              <div className="login-field">

                <div className="password-label">

                  <label htmlFor="password">
                    Password
                  </label>

                  <Link to="/forgot-password">
                    Forgot password?
                  </Link>

                </div>

                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                />

              </div>

              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

            </form>

            <div className="login-divider">
              <span>or</span>
            </div>

            <div className="signup-text">
              Don't have an account?
              <Link to="/register">
                Create an account
              </Link>
            </div>

          </div>

        </div>

      </main>
    </>
  );
}

export default Login;