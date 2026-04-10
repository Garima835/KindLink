import React from 'react';
import { getTimeRemaining, isExpired } from '../utils/helpers';
import '../styles/GiftCard.css';

/**
 * GiftCard component - Displays gift information
 * Shows different details based on whether user is gifterId or receiverId
 */
const GiftCard = ({ gift, type, onStatusChange, onChatClick }) => {
  const isExpiredGift = isExpired(gift.expiresAt);

  const getStatusColor = (status) => {
    switch (status) {
      case 'awaiting_drop':
        return 'status-pending';
      case 'dropped':
        return 'status-dropped';
      case 'collected':
        return 'status-collected';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const handleStatusUpdate = (newStatus) => {
    onStatusChange(gift.giftId, newStatus);
  };

  return (
    <div className={`gift-card ${getStatusColor(gift.status)}`}>
      <div className="gift-header">
        <h4>Gift #{gift.giftId.substring(0, 8)}</h4>
        <span className={`status ${gift.status}`}>{gift.status.replace(/_/g, ' ')}</span>
      </div>

      {type === 'sent' ? (
        <div className="gift-content">
          <p><strong>For:</strong> Wish ID: {gift.wishId.substring(0, 8)}</p>
          <p><strong>Drop Point:</strong> {gift.dropPoint}</p>
          <p className="gift-code">Code: <code>{gift.code}</code></p>
          <p className="gift-date">
            {isExpiredGift ? (
              <span className="expired">⚠️ Code Expired</span>
            ) : (
              <span>{getTimeRemaining(gift.expiresAt)}</span>
            )}
          </p>

          <div className="gift-actions">
            {onChatClick && (
              <button
                onClick={() => onChatClick(gift.giftId)}
                className="chat-btn"
              >
                💬 Chat
              </button>
            )}

            {gift.status === 'awaiting_drop' && (
              <button
                onClick={() => handleStatusUpdate('dropped')}
                className="btn-small"
              >
                Mark as Dropped
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="gift-content">
          <p><strong>Wish ID:</strong> {gift.wishId.substring(0, 8)}</p>
          <p><strong>Drop Point:</strong> {gift.dropPoint}</p>
          <p className="gift-code">Pickup Code: <code>{gift.pickupCode}</code></p>
          <p className="gift-info">
            Someone gifted your wish! Use this code to pick it up at {gift.dropPoint}.
          </p>

          <div className="gift-actions">
            {onChatClick && (
              <button
                onClick={() => onChatClick(gift.giftId)}
                className="chat-btn"
              >
                💬 Chat
              </button>
            )}

            {gift.status === 'dropped' && (
              <button
                onClick={() => handleStatusUpdate('collected')}
                className="btn-small"
              >
                I've Collected the Gift
              </button>
            )}

            {gift.status === 'collected' && (
              <button
                onClick={() => handleStatusUpdate('completed')}
                className="btn-small"
              >
                Mark as Complete
              </button>
            )}
          </div>
        </div>
      )}

      {isExpiredGift && (
        <p className="warning">⚠️ This gift code has expired and can no longer be used.</p>
      )}
    </div>
  );
};

export default GiftCard;
