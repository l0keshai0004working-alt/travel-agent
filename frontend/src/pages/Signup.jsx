// src/pages/Signup.jsx
import { useState } from "react";
import { authApi } from "../../utils/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "../styles/auth.css";

const SignupPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    navigate("/dashboard");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authApi.register(username, email, password);
      const { token, user } = await authApi.login(email, password);
      login(token, user);
      navigate("/dashboard");
    } catch (err) {
      let msg = "Signup failed. Please try again.";
      if (err?.response?.data?.message) msg = err.response.data.message;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Header />
      <div className="auth-container">
        <div className="auth-split">
          <div className="auth-brand">
            <h2>Start your journey with Itineria</h2>
            <p>Join thousands of travelers using AI to plan unforgettable trips around the world.</p>
            <div className="brand-features">
              <div className="brand-feature">✓ Free to get started</div>
              <div className="brand-feature">✓ No credit card required</div>
              <div className="brand-feature">✓ Create unlimited itineraries</div>
            </div>
          </div>
          <div className="auth-form-section">
            <div className="auth-card">
              <h1>Sign up</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose a username"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    minLength={6}
                    required
                  />
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Creating account..." : "Sign up"}
                </button>
              </form>
              <div className="auth-footer">
                Already have an account?{" "}
                <a href="/login" className="auth-link">Log in</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
