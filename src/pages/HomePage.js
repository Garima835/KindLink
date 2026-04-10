import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/HomePage.css';

/**
 * Home page - Landing page with information about KindLink
 * Shown to unauthenticated users
 */
const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // redirect authenticated users to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>🎁 KindLink</h1>
          <h2>Anonymous Campus Gifting</h2>
          <p>
            A secure, private platform where your college community can share wishes
            and gifts without revealing identities.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn-primary">
              Login
            </Link>
            <Link to="/signup" className="btn-secondary">
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why KindLink?</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>🔒 Completely Anonymous</h3>
            <p>Your real identity is never exposed. Only your alias is visible to others.</p>
          </div>
          <div className="feature">
            <h3>🎯 Simple Wishes</h3>
            <p>Post what you need and help others find meaningful ways to give.</p>
          </div>
          <div className="feature">
            <h3>🤝 Build Community</h3>
            <p>Create karma and goodwill while supporting your college community.</p>
          </div>
          <div className="feature">
            <h3>✨ Secure Gifting</h3>
            <p>Exchange gifts using unique codes with 48-hour expiration for safety.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Sign Up</h3>
            <p>Create an account with your college email (@college.edu)</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Create or Browse</h3>
            <p>Post a wish or browse what others are looking for</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Match & Gift</h3>
            <p>When you find a wish you can fulfill, create a gift match</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Exchange</h3>
            <p>Drop the gift at the designated location using the secure code</p>
          </div>
        </div>
      </section>

      <section className="security">
        <h2>Your Privacy Matters</h2>
        <div className="security-items">
          <div className="security-item">
            <strong>✓ Email Hidden:</strong> Your college email is never shown to other users
          </div>
          <div className="security-item">
            <strong>✓ Random Alias:</strong> Get a unique anonymous alias automatically
          </div>
          <div className="security-item">
            <strong>✓ Secure Codes:</strong> 6-character codes for safe gift exchanges
          </div>
          <div className="security-item">
            <strong>✓ Firebase Security:</strong> Enterprise-grade security with Firestore
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Join?</h2>
        <p>Start spreading kindness in your college community today.</p>
        <Link to="/signup" className="btn-primary-large">
          Create Your Anonymous Account
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
