import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserNotifications, markNotificationAsRead } from '../services/giftService';
import { Navigate } from 'react-router-dom';
import '../styles/NotificationsPage.css';

/**
 * Notifications page - Shows user notifications
 */
const NotificationsPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      loadNotifications();
    }
  }, [isAuthenticated]);

  const loadNotifications = async () => {
    try {
      const userNotifications = await getUserNotifications(user.uid);
      setNotifications(userNotifications);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);
      setNotifications(notifications.map(notif =>
        notif.notificationId === notificationId
          ? { ...notif, read: true }
          : notif
      ));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const formatNotificationMessage = (notification) => {
    switch (notification.type) {
      case 'wish_accepted':
        return `🎉 Someone accepted your wish "${notification.data.wishTitle || 'a wish'}"! Use pickup code: ${notification.data.pickupCode} at ${notification.data.dropPoint}`;
      default:
        return 'You have a new notification';
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        <section className="notifications-header">
          <h1>🔔 Notifications</h1>
          <p>Stay updated on your gift exchanges</p>
        </section>

        {loading ? (
          <div className="loading">Loading notifications...</div>
        ) : notifications.length > 0 ? (
          <section className="notifications-list">
            {notifications.map((notification) => (
              <div
                key={notification.notificationId}
                className={`notification-item ${!notification.read ? 'unread' : ''}`}
              >
                <div className="notification-content">
                  <p>{formatNotificationMessage(notification)}</p>
                  <span className="notification-time">
                    {new Date(notification.createdAt.seconds * 1000).toLocaleString()}
                  </span>
                </div>
                {!notification.read && (
                  <button
                    onClick={() => handleMarkAsRead(notification.notificationId)}
                    className="mark-read-btn"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <p>No notifications yet. When someone accepts your wish, you'll be notified here!</p>
          </section>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;