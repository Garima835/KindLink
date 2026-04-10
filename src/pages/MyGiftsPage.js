import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserGifts, updateGiftStatus } from '../services/giftService';
import { Navigate } from 'react-router-dom';
import GiftCard from '../components/GiftCard';
import ChatModal from '../components/ChatModal';
import Alert from '../components/Alert';
import '../styles/MyGiftsPage.css';

/**
 * My Gifts page - Shows gifts user has sent and received
 * Allows users to track gift status and mark gifts as collected/completed
 */
const MyGiftsPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertType, setAlertType] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [activeTab, setActiveTab] = useState('received'); // received or sent
  const [chatModal, setChatModal] = useState({ show: false, giftId: null });

  useEffect(() => {
    if (isAuthenticated) {
      loadGifts();
    }
  }, [isAuthenticated]);

  const loadGifts = async () => {
    try {
      const userGifts = await getUserGifts(user.uid);
      setGifts(userGifts);
    } catch (error) {
      console.error('Error loading gifts:', error);
      setAlertType('error');
      setAlertMessage('Failed to load gifts');
    } finally {
      setLoading(false);
    }
  };

  const handleChatClick = (giftId) => {
    setChatModal({ show: true, giftId: giftId });
  };

  const handleCloseChat = () => {
    setChatModal({ show: false, giftId: null });
  };

  const handleStatusChange = async (giftId, newStatus) => {
    try {
      await updateGiftStatus(giftId, newStatus, user.uid);
      setAlertType('success');
      setAlertMessage(`Gift status updated to ${newStatus.replace(/_/g, ' ')}`);
      
      // Reload gifts
      setTimeout(() => {
        loadGifts();
      }, 1500);
    } catch (error) {
      setAlertType('error');
      setAlertMessage(error.message || 'Failed to update gift status');
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const sentGifts = gifts.filter((g) => g.type === 'sent');
  const receivedGifts = gifts.filter((g) => g.type === 'received');
  const displayGifts = activeTab === 'sent' ? sentGifts : receivedGifts;

  return (
    <div className="my-gifts-page">
      <Alert
        type={alertType}
        message={alertMessage}
        onClose={() => {
          setAlertType('');
          setAlertMessage('');
        }}
      />

      <div className="gifts-container">
        <section className="gifts-header">
          <h1>My Gifts 🎁</h1>
          <p>Track gifts you've sent and received</p>
        </section>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'received' ? 'active' : ''}`}
            onClick={() => setActiveTab('received')}
          >
            Gifts I Received ({receivedGifts.length})
          </button>
          <button
            className={`tab ${activeTab === 'sent' ? 'active' : ''}`}
            onClick={() => setActiveTab('sent')}
          >
            Gifts I Sent ({sentGifts.length})
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading your gifts...</div>
        ) : displayGifts.length > 0 ? (
          <section className="gifts-grid">
            {displayGifts.map((gift) => (
              <GiftCard
                key={gift.giftId}
                gift={gift}
                type={gift.type}
                onStatusChange={handleStatusChange}
                onChatClick={handleChatClick}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <p>
              {activeTab === 'sent'
                ? 'You haven\'t sent any gifts yet. Browse wishes to get started!'
                : 'You haven\'t received any gifts yet. Check back soon!'}
            </p>
          </section>
        )}

        <section className="status-guide">
          <h3>📊 Gift Status Guide:</h3>
          <div className="status-info">
            <div className="status-item">
              <strong>awaiting_drop:</strong> You've created the gift, now drop it at the location
            </div>
            <div className="status-item">
              <strong>dropped:</strong> You've left the gift. Recipient will collect it.
            </div>
            <div className="status-item">
              <strong>collected:</strong> Recipient has picked up the gift
            </div>
            <div className="status-item">
              <strong>completed:</strong> Gift exchange is complete!
            </div>
          </div>
        </section>
      </div>

      {chatModal.show && (
        <ChatModal
          giftId={chatModal.giftId}
          currentUserId={user.uid}
          onClose={handleCloseChat}
        />
      )}
    </div>
  );
};

export default MyGiftsPage;
