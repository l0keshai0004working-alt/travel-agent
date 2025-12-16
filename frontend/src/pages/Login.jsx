// src/pages/Login.jsx
import { useState } from "react";
import { authApi } from "../../utils/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "../styles/auth.css";

const LoginPage = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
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
      const { token, user } = await authApi.login(email, password);
      login(token, user);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Invalid email or password";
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
            <h2>Welcome back to Itineria</h2>
            <p>Continue planning your dream adventures with AI-powered travel assistance.</p>
            <div className="brand-features">
              <div className="brand-feature">✓ Smart itinerary builder</div>
              <div className="brand-feature">✓ Personalized recommendations</div>
              <div className="brand-feature">✓ Save and share trips</div>
            </div>
          </div>
          <div className="auth-form-section">
            <div className="auth-card">
              <h1>Log in</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    autoComplete="username"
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
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Logging in..." : "Log in"}
                </button>
              </form>
              <div className="auth-footer">
                Don't have an account?{" "}
                <a href="/signup" className="auth-link">Sign up</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
