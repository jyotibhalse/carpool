import React, { useState } from "react";
import "./login.css";
import logo from "./logo.png";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  const [error, setError] = useState("");
  const [modalContent, setModalContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username || !formData.password) {
      setError("⚠️ Please enter both username and password.");
      return;
    }

    if (formData.username === "test" && formData.password === "1234") {
      alert("✅ Login Successful!");
    } else {
      setError("❌ Invalid username or password");
    }
  };

  // Open modal with content
  const handleShowModal = (type) => {
    if (type === "terms") {
      setModalTitle("Terms & Conditions");
      setModalContent(
        `📜 Terms and Conditions\n
1. You must be 18 or older to use RideHive.
2. Do not misuse the platform for illegal activities.
3. The company is not responsible for user conduct.
4. Payment disputes should be resolved directly with drivers.
5. By logging in, you agree to follow community guidelines.`
      );
    } else if (type === "privacy") {
      setModalTitle("Privacy Policy");
      setModalContent(
        `🔒 Privacy Policy\n
1. We respect your privacy and protect your data.
2. Your data will not be shared without consent.
3. You can request account deletion anytime.
4. We may use anonymized data to improve services.
5. By logging in, you consent to our data practices.`
      );
    }
    setShowModal(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setModalContent("");
    setModalTitle("");
  };

  return (
    <section className="signup-container">
      <div className="form-box">
        {/* Logo */}
        <div className="brand-logo">
          <img src={logo} alt="logo" width={80} />
        </div>

        {/* Welcome text */}
        <h2>Welcome Back!!</h2>
        <p className="highlight">Login to access your rides</p>

        {/* Login form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Email / User Name"
            value={formData.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          {/* Remember Me + Forgot Password */}
          <div className="form-options">
            <label>
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />{" "}
              Remember Me
            </label>
            <a href="#" className="forgot-link">
              Forgot Password?
            </a>
          </div>

          {/* Error message */}
          {error && <p className="error">{error}</p>}

          {/* Submit button */}
          <a href="accounts.js">
  <button type="button">Login and start riding</button>
</a>
        </form>

        {/* Terms & Privacy */}
        <p className="terms">
          By logging in you agree to our{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() => handleShowModal("terms")}
          >
            Terms
          </button>{" "}
          and{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() => handleShowModal("privacy")}
          >
            Privacy Policy
          </button>
          .
        </p>

        {/* Signup link */}
        <p className="signup-text">
          Don’t have an account? <a href="/signup">Signup</a>
        </p>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{modalTitle}</h3>
            <div className="modal-content">
              <pre>{modalContent}</pre>
            </div>
            <button className="close-btn" onClick={handleCloseModal}>
              X
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
