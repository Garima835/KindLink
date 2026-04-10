import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage, getChatMessages } from '../services/giftService';
import { formatDate } from '../utils/helpers';
import '../styles/ChatModal.css';

/**
 * Chat Modal Component - Anonymous chat between gifter and receiver
 */
const ChatModal = ({ giftId, currentUserId, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadMessages();
  }, [giftId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      const chatMessages = await getChatMessages(giftId, currentUserId);
      setMessages(chatMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    setSending(true);
    try {
      await sendChatMessage(giftId, currentUserId, newMessage.trim());
      setNewMessage('');
      // Reload messages to show the new one
      await loadMessages();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message: ' + error.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="chat-modal-overlay">
      <div className="chat-modal">
        <div className="chat-header">
          <h3>💬 Anonymous Chat</h3>
          <button onClick={onClose} className="close-chat-btn">×</button>
        </div>

        <div className="chat-messages">
          {loading ? (
            <div className="loading-messages">Loading messages...</div>
          ) : messages.length > 0 ? (
            messages.map((message) => (
              <div
                key={message.messageId}
                className={`message ${message.senderId === currentUserId ? 'own' : 'other'}`}
              >
                <div className="message-content">
                  <p>{message.message}</p>
                  <span className="message-time">
                    {formatDate(message.createdAt)}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-messages">
              <p>No messages yet. Start the conversation!</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="chat-input-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="chat-input"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={!newMessage.trim() || sending}
            className="send-btn"
          >
            {sending ? 'Sending...' : 'Send'}
          </button>
        </form>

        <div className="chat-info">
          <p>🔒 Your identity is completely anonymous in this chat</p>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;