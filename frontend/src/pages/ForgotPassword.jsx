import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main className="login-page">

        <div className="login-card forgot-card">

          <div className="login-header">
            <div className="login-logo">
              🔐
            </div>

            <h2>Forgot Password?</h2>

            <p>
              Enter your email and we'll help you reset
              your password.
            </p>
          </div>

          {submitted ? (
            <div className="reset-message">
              <h3>Check your email 📩</h3>

              <p>
                If an account exists with{" "}
                <strong>{email}</strong>, you will
                receive password reset instructions.
              </p>

              <Link to="/login" className="login-button">
                Back to Login
              </Link>
            </div>
          ) : (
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

              <button
                type="submit"
                className="login-button"
              >
                Send Reset Link
              </button>

            </form>
          )}

          <div className="signup-text">
            Remember your password?
            <Link to="/login">
              Back to Login
            </Link>
          </div>

        </div>

      </main>
    </>
  );
}

export default ForgotPassword;