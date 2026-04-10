import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import CreateWishPage from './pages/CreateWishPage';
import BrowseWishesPage from './pages/BrowseWishesPage';
import MyGiftsPage from './pages/MyGiftsPage';
import NotificationsPage from './pages/NotificationsPage';
import './styles/index.css';

/**
 * Main App Component
 * Sets up routing and authentication context for the entire application
 */
function App() {
  return (
    <Router>
      <AuthProvider>
        <Header />
        <main style={{ minHeight: 'calc(100vh - 140px)' }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <DashboardPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/create-wish"
              element={
                <PrivateRoute>
                  <CreateWishPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/browse"
              element={
                <PrivateRoute>
                  <BrowseWishesPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-gifts"
              element={
                <PrivateRoute>
                  <MyGiftsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/notifications"
              element={
                <PrivateRoute>
                  <NotificationsPage />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;
