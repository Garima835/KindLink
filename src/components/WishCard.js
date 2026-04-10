import React, { useState } from 'react';
import { formatDate } from '../utils/helpers';
import '../styles/WishCard.css';

/**
 * WishCard component - Displays a single wish in a card format
 * Shows wish details and action button (gift this)
 */
const WishCard = ({ wish, onGiftClick, onDeleteClick, currentUserId }) => {
  const [isLoading, setIsLoading] = useState(false);

  const canGift = wish.postedBy !== currentUserId && wish.status === 'open';
  const isOwnWish = wish.postedBy === currentUserId;

  const handleGiftClick = async () => {
    setIsLoading(true);
    try {
      await onGiftClick(wish.wishId);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = async () => {
    setIsLoading(true);
    try {
      await onDeleteClick(wish.wishId);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="wish-card">
      <div className="wish-header">
        <h3>{wish.title}</h3>
        <span className={`status ${wish.status}`}>{wish.status}</span>
      </div>

      <p className="wish-category">Category: {wish.category}</p>
      <p className="wish-description">{wish.description}</p>

      <div className="wish-footer">
        <span className="wish-by">Posted by {wish.alias}</span>
        <span className="wish-date">{formatDate(wish.createdAt)}</span>
      </div>

      {canGift && (
        <button
          onClick={handleGiftClick}
          disabled={isLoading}
          className="gift-btn"
        >
          {isLoading ? 'Processing...' : '🎁 Gift This'}
        </button>
      )}

      {isOwnWish && wish.status === 'open' && (
        <div className="own-wish-actions">
          <p className="own-wish-message">This is your wish</p>
          <button
            onClick={handleDeleteClick}
            disabled={isLoading}
            className="delete-wish-btn"
          >
            {isLoading ? 'Deleting...' : '🗑️ Delete My Wish'}
          </button>
        </div>
      )}

      {!canGift && wish.status === 'open' && !isOwnWish && (
        <p className="own-wish-message">This is not your wish</p>
      )}
    </div>
  );
};

export default WishCard;
