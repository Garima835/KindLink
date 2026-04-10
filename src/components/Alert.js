import React from 'react';
import '../styles/Alert.css';

/**
 * Alert component - Displays success, error, or info messages
 */
const Alert = ({ type, message, onClose }) => {
  React.useEffect(() => {
    if (type && message) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [type, message, onClose]);

  if (!type || !message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <p>{message}</p>
      <button onClick={onClose} className="alert-close">&times;</button>
    </div>
  );
};

export default Alert;
