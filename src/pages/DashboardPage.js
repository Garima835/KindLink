import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getOpenWishes, getUserWishes, deleteWish } from '../services/wishService';
import { Navigate, Link } from 'react-router-dom';
import '../styles/DashboardPage.css';

/**
 * Dashboard page - User's main landing page after login
 * Shows welcome message, quick stats, and user's wishes
 */
const DashboardPage = () => {
  const { user, userData, isAuthenticated } = useAuth();
  const [wishesData, setWishesData] = useState([]);
  const [allWishes, setAllWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ show: false, wishId: null });
  const [deleting, setDeleting] = useState(false);

  const loadUserWishes = useCallback(async () => {
    try {
      const userWishes = await getUserWishes(user.uid);
      setWishesData(userWishes);
    } catch (error) {
      console.error('Error loading user wishes:', error);
    }
  }, [user]);

  const loadAllWishes = useCallback(async () => {
    try {
      const openWishes = await getOpenWishes();
      setAllWishes(openWishes);
    } catch (error) {
      console.error('Error loading all wishes:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadUserWishes();
      loadAllWishes();
    }
  }, [user, loadUserWishes, loadAllWishes]);

  const handleDeleteWish = async (wishId) => {
    setDeleting(true);
    try {
      await deleteWish(wishId, user.uid);
      setWishesData(wishesData.filter((w) => w.wishId !== wishId));
      setDeleteModal({ show: false, wishId: null });
    } catch (error) {
      console.error('Error deleting wish:', error);
      alert(error.message || 'Failed to delete wish');
    } finally {
      setDeleting(false);
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const activeWish = wishesData.find((w) => w.status === 'open');
  const completedWishes = wishesData.filter((w) => w.status === 'completed').length;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <section className="welcome-section">
          <h1>Welcome, {userData?.alias}! 👋</h1>
          <p className="welcome-text">
            You're part of the anonymous gifting community at your college.
            Your real identity is completely hidden - only your alias is visible to others.
          </p>
        </section>

        <section className="stats-section">
          <div className="stat-card">
            <h3>Your Karma</h3>
            <p className="stat-value">{userData?.karma || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Gifts Received</h3>
            <p className="stat-value">{userData?.giftsReceived || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Active Wishes</h3>
            <p className="stat-value">{wishesData.filter((w) => w.status === 'open').length}</p>
          </div>
          <div className="stat-card">
            <h3>Wishes Fulfilled</h3>
            <p className="stat-value">{completedWishes}</p>
          </div>
        </section>

        <section className="actions-section">
          {!activeWish ? (
            <Link to="/create-wish" className="btn-primary">
              + Create a New Wish
            </Link>
          ) : (
            <div className="has-active-wish">
              <p>You already have an active wish. You can replace it with a new one or view your gifts.</p>
              <button
                onClick={() => setDeleteModal({ show: true, wishId: activeWish.wishId })}
                className="btn-danger"
              >
                🗑️ Delete & Create New
              </button>
              <Link to="/my-gifts" className="btn-secondary">
                View Your Gifts
              </Link>
            </div>
          )}

          <Link to="/browse" className="btn-secondary">
            Browse Wishes & Gift Others 🎁
          </Link>
        </section>

        {loading ? (
          <div className="loading">Loading community wishes...</div>
        ) : allWishes.filter(wish => wish.postedBy !== user.uid).length > 0 ? (
          <section className="wishes-section">
            <h2>Recent Community Wishes</h2>
            <div className="wishes-list">
              {allWishes.filter(wish => wish.postedBy !== user.uid).slice(0, 5).map((wish) => (
                <div key={wish.wishId} className="wish-summary">
                  <h3>{wish.title}</h3>
                  <p>{wish.description.substring(0, 100)}...</p>
                  <div className="wish-meta">
                    <span className="wish-by">by {wish.alias}</span>
                    <span className={`status ${wish.status}`}>{wish.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/browse" className="btn-secondary">
              View All Wishes & Gift Others 🎁
            </Link>
          </section>
        ) : (
          <section className="empty-state">
            <p>No other wishes in the community yet. Check back soon or be the first to create one!</p>
            <Link to="/create-wish" className="btn-primary">
              Create Your First Wish
            </Link>
          </section>
        )}

        {deleteModal.show && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Delete & Replace Wish?</h2>
              <p>
                Are you sure you want to delete your current wish? You can then create a new one.
              </p>
              <div className="modal-actions">
                <button
                  onClick={() => {
                    handleDeleteWish(deleteModal.wishId);
                    // Redirect to create wish page after delete
                    setTimeout(() => {
                      window.location.href = '/create-wish';
                    }, 500);
                  }}
                  disabled={deleting}
                  className="btn-danger"
                >
                  {deleting ? 'Deleting...' : 'Yes, Delete It'}
                </button>
                <button
                  onClick={() => setDeleteModal({ show: false, wishId: null })}
                  disabled={deleting}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
