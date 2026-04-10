import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getOpenWishes, deleteWish } from '../services/wishService';
import { createGift } from '../services/giftService';
import { Navigate } from 'react-router-dom';
import WishCard from '../components/WishCard';
import Alert from '../components/Alert';
import '../styles/BrowseWishesPage.css';

/**
 * Browse Wishes page - Shows all open wishes on campus
 * Users can gift wishes they find interesting (except their own)
 */
const BrowseWishesPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [wishes, setWishes] = useState([]);
  const [filteredWishes, setFilteredWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [alertType, setAlertType] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [giftModal, setGiftModal] = useState({ show: false, wishId: null });
  const [dropPoint, setDropPoint] = useState('Library Desk');

  useEffect(() => {
    if (isAuthenticated) {
      loadWishes();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    filterWishes();
  }, [wishes, searchTerm, categoryFilter]);

  const loadWishes = async () => {
    try {
      const openWishes = await getOpenWishes();
      setWishes(openWishes);
    } catch (error) {
      console.error('Error loading wishes:', error);
      setAlertType('error');
      setAlertMessage('Failed to load wishes');
    } finally {
      setLoading(false);
    }
  };

  const filterWishes = () => {
    let filtered = wishes;

    if (searchTerm) {
      filtered = filtered.filter(
        (wish) =>
          wish.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          wish.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((wish) => wish.category === categoryFilter);
    }

    setFilteredWishes(filtered);
  };

  const handleGiftClick = (wishId) => {
    setGiftModal({ show: true, wishId: wishId });
  };

  const handleConfirmGift = async () => {
    try {
      const result = await createGift(user.uid, giftModal.wishId, dropPoint);
      setAlertType('success');
      setAlertMessage(
        `🎁 Gift created! Code: ${result.code} - Drop it at ${result.dropPoint} within 48 hours`
      );
      
      // Reload wishes to update status
      setTimeout(() => {
        loadWishes();
      }, 2000);
      
      // Close modal
      setGiftModal({ show: false, wishId: null });
      setDropPoint('Library Desk');
    } catch (error) {
      setAlertType('error');
      setAlertMessage(error.message || 'Failed to create gift');
    }
  };

  const handleDeleteClick = async (wishId) => {
    try {
      await deleteWish(wishId, user.uid);
      setAlertType('success');
      setAlertMessage('✅ Your wish has been deleted successfully');
      
      // Reload wishes to remove the deleted one
      setTimeout(() => {
        loadWishes();
      }, 1500);
    } catch (error) {
      setAlertType('error');
      setAlertMessage(error.message || 'Failed to delete wish');
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const categories = ['book', 'coffee', 'snacks', 'stationery', 'help', 'other'];

  return (
    <div className="browse-page">
      <Alert
        type={alertType}
        message={alertMessage}
        onClose={() => {
          setAlertType('');
          setAlertMessage('');
        }}
      />

      <div className="browse-container">
        <section className="browse-header">
          <h1>Browse Open Wishes 🎁</h1>
          <p>See what your community needs and spread some kindness!</p>
        </section>

        <section className="filter-section">
          <input
            type="text"
            placeholder="Search wishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="category-filter"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <button onClick={loadWishes} className="btn-refresh">
            🔄 Refresh
          </button>
        </section>

        {loading ? (
          <div className="loading">Loading wishes...</div>
        ) : filteredWishes.length > 0 ? (
          <section className="wishes-grid">
            {filteredWishes.map((wish) => (
              <WishCard
                key={wish.wishId}
                wish={wish}
                onGiftClick={handleGiftClick}
                onDeleteClick={handleDeleteClick}
                currentUserId={user.uid}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <p>
              {wishes.length === 0
                ? 'No open wishes yet. Be the first to create one!'
                : 'No wishes match your filters.'}
            </p>
          </section>
        )}

        <section className="info-box">
          <h3>💡 How it works:</h3>
          <ul>
            <li>Browse all open wishes from your community</li>
            <li>Click "Gift This" to create a gift match</li>
            <li>You'll get a unique code to deliver the gift</li>
            <li>Drop it at the specified location within 48 hours</li>
            <li>Track your gift status in My Gifts page</li>
          </ul>
        </section>
      </div>

      {giftModal.show && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>🎁 Create Gift</h2>
            <p>Where would you like to drop off this gift?</p>
            <div className="form-group">
              <label htmlFor="dropPoint">Drop-off Location:</label>
              <input
                type="text"
                id="dropPoint"
                value={dropPoint}
                onChange={(e) => setDropPoint(e.target.value)}
                placeholder="e.g., Library Desk, Student Center, Dorm Lobby"
                className="location-input"
              />
            </div>
            <div className="modal-actions">
              <button
                onClick={handleConfirmGift}
                className="btn-primary"
              >
                Create Gift
              </button>
              <button
                onClick={() => {
                  setGiftModal({ show: false, wishId: null });
                  setDropPoint('Library Desk');
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseWishesPage;
