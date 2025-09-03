import React, { useState } from "react";
import "./signup.css";
import logo from "./logo.png";
import tree from "./tree.png";
import img1 from "./1.png";
import img2 from "./2.png";
import img3 from "./3.png";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("⚠️ Please fill out all fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("❌ Passwords do not match.");
      return;
    }

    if (formData.rememberMe) {
      localStorage.setItem("signupData", JSON.stringify(formData));
    }

    alert("✅ Signup Successful!");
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
5. By signing up, you agree to follow community guidelines.`
      );
    } else if (type === "privacy") {
      setModalTitle("Privacy Policy");
      setModalContent(
        `🔒 Privacy Policy\n
1. We respect your privacy and protect your data.
2. Your data will not be shared without consent.
3. You can request account deletion anytime.
4. We may use anonymized data to improve services.
5. By signing up, you consent to our data practices.`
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
      {/* Signup Form */}
      <div className="form-box">
        <h2>Join RideHive — Travel Smarter Together!</h2>
        <p className="highlight">
          ❝Sign up to save money, reduce traffic, and meet like-minded travelers.❞
        </p>
        <img src={logo} alt="logo" width={100} />

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {/* Remember Me */}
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
          </div>

          {/* Error message */}
          {error && <p className="error">{error}</p>}

           <a href="accounts.js">
  <button type="button">signup and start riding</button>
</a>
        </form>

        <p className="terms">
          By signing up you agree to our{" "}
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
        <p className="login-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>

      {/* Side Info */}
      <div className="side-info">
        <img src={tree} alt="Bike Location" className="illustration" width={2000} />
        <div className="features">
          <div className="feature">
            <img src={img1} alt="Share Rides" />
            <p>Share rides and split costs to save money on every trip.</p>
          </div>
          <div className="feature">
            <img src={img2} alt="Trusted Riders" />
            <p>Travel confidently with verified riders and trusted drivers.</p>
          </div>
          <div className="feature">
            <img src={img3} alt="Tracking" />
            <p>Know exactly when your ride will arrive for hassle-free travel.</p>
          </div>
        </div>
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
