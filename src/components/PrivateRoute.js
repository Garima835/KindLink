import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

/**
 * PrivateRoute component - Guards routes that require authentication
 * Redirects to login if user is not authenticated
 */
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Styles for loading state
  const styles = {
    container: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      zIndex: 9999,
    },
    spinner: {
      width: '60px',
      height: '60px',
      border: '4px solid rgba(255, 255, 255, 0.3)',
      borderTop: '4px solid white',
      borderRadius: '50%',
      animation: 'spin 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite',
      marginBottom: '20px',
      boxShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
    },
    text: {
      color: 'white',
      fontSize: '18px',
      fontWeight: '500',
      letterSpacing: '0.5px',
      textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
      animation: 'pulse 1.5s ease-in-out infinite',
      margin: 0,
    },
    giftEmoji: {
      fontSize: '40px',
      marginBottom: '20px',
      animation: 'float 3s ease-in-out infinite',
    },
    progressBar: {
      width: '200px',
      height: '4px',
      background: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '10px',
      marginTop: '20px',
      overflow: 'hidden',
      position: 'relative',
    },
    progressFill: {
      width: '60%',
      height: '100%',
      background: 'linear-gradient(90deg, white, #a78bfa)',
      borderRadius: '10px',
      animation: 'progress 1.5s ease-in-out infinite',
      position: 'absolute',
      left: '-60%',
    }
  };

  // Keyframes animations as string
  const keyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    @keyframes pulse {
      0%, 100% { 
        opacity: 0.8;
        transform: scale(1);
      }
      50% { 
        opacity: 1;
        transform: scale(1.05);
      }
    }
    
    @keyframes float {
      0%, 100% { 
        transform: translateY(0) rotate(0deg);
      }
      50% { 
        transform: translateY(-10px) rotate(5deg);
      }
    }
    
    @keyframes progress {
      0% { left: -60%; }
      100% { left: 100%; }
    }
    
    @keyframes shimmer {
      0% { background-position: -1000px 0; }
      100% { background-position: 1000px 0; }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{keyframes}</style>
        <div style={styles.container}>
          <div style={styles.giftEmoji}>🎁</div>
          <div style={styles.spinner}></div>
          <p style={styles.text}>Loading your secure session...</p>
          <div style={styles.progressBar}>
            <div style={styles.progressFill}></div>
          </div>
          <p style={{...styles.text, fontSize: '14px', marginTop: '30px', opacity: 0.7}}>
            KindLink • Anonymous Gifting
          </p>
        </div>
      </>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;