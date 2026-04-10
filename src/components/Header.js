import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logOut } from '../services/authService';
import '../styles/Header.css';

/**
 * Header component - Navigation bar displayed on all pages
 * Shows different links based on authentication status
 */
const Header = () => {
  const { isAuthenticated, userData } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🎁 KindLink</h1>
        </Link>

        <nav className="nav">
          {isAuthenticated ? (
            <>
              <span className="welcome">Welcome, {userData?.alias}!</span>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/browse" className="nav-link">Browse Wishes</Link>
              <Link to="/my-gifts" className="nav-link">My Gifts</Link>
              <Link to="/notifications" className="nav-link">🔔 Notifications</Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
