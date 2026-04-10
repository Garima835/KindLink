import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signIn } from '../services/authService';
import Alert from '../components/Alert';

/**
 * Login page - Authenticate users with email and password
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [alertType, setAlertType] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Styles
  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8b5cf6 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 40%),
        repeating-linear-gradient(45deg, transparent 0px, transparent 30px, rgba(255, 255, 255, 0.03) 30px, rgba(255, 255, 255, 0.03) 60px)
      `,
      animation: 'backgroundFloat 30s ease-in-out infinite alternate',
      pointerEvents: 'none',
    },
    floatingEmojis: {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      fontSize: '100px',
      opacity: 0.1,
      whiteSpace: 'nowrap',
      animation: 'floatEmojis 25s linear infinite',
      pointerEvents: 'none',
    },
    container: {
      position: 'relative',
      maxWidth: '500px',
      width: '100%',
      zIndex: 2,
      animation: 'containerAppear 0.8s ease-out',
    },
    box: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      padding: '50px 40px',
      borderRadius: '40px',
      boxShadow: '0 30px 60px -20px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      position: 'relative',
      overflow: 'hidden',
    },
    boxGlow: {
      content: '""',
      position: 'absolute',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      background: 'radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.2), transparent 70%)',
      opacity: 0,
      transition: 'opacity 0.6s ease',
      pointerEvents: 'none',
      animation: 'rotateGradient 15s linear infinite',
    },
    title: {
      fontFamily: '"Clash Display", -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '36px',
      marginBottom: '10px',
      background: 'linear-gradient(135deg, #1e293b, #8b5cf6, #06b6d4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      backgroundSize: '200% 200%',
      animation: 'gradientShift 8s ease infinite',
      textAlign: 'center',
      letterSpacing: '-0.5px',
    },
    subtitle: {
      textAlign: 'center',
      color: '#475569',
      fontSize: '16px',
      marginBottom: '40px',
      position: 'relative',
      padding: '10px',
    },
    subtitleEmoji: {
      position: 'absolute',
      fontSize: '20px',
      opacity: 0.3,
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '25px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      position: 'relative',
      animation: 'fieldAppear 0.5s ease-out forwards',
      opacity: 0,
      transform: 'translateY(20px)',
    },
    label: {
      fontWeight: '600',
      color: '#0f172a',
      fontSize: '14px',
      letterSpacing: '0.3px',
      paddingLeft: '25px',
      position: 'relative',
    },
    labelIcon: {
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '14px',
      opacity: 0,
      transition: 'opacity 0.3s ease',
    },
    input: {
      width: '100%',
      padding: '16px 20px',
      border: '2px solid rgba(139, 92, 246, 0.1)',
      borderRadius: '20px',
      fontSize: '15px',
      transition: 'all 0.3s ease',
      background: 'white',
      fontFamily: 'inherit',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
      outline: 'none',
    },
    inputFocus: {
      borderColor: '#8b5cf6',
      boxShadow: '0 0 0 5px rgba(139, 92, 246, 0.1), 0 4px 20px rgba(139, 92, 246, 0.2)',
      transform: 'translateY(-2px)',
    },
    button: {
      background: 'linear-gradient(135deg, #8b5cf6, #06b6d4, #8b5cf6)',
      backgroundSize: '200% 200%',
      color: 'white',
      padding: '18px 30px',
      border: 'none',
      borderRadius: '40px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      fontFamily: '"Clash Display", sans-serif',
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      boxShadow: '0 15px 35px -5px rgba(139, 92, 246, 0.4)',
      position: 'relative',
      overflow: 'hidden',
      marginTop: '20px',
      animation: 'buttonAppear 0.8s ease-out 0.6s both',
    },
    buttonDisabled: {
      background: 'linear-gradient(135deg, #cbd5e1, #94a3b8)',
      opacity: 0.7,
      cursor: 'not-allowed',
      boxShadow: 'none',
    },
    buttonIcon: {
      position: 'absolute',
      left: '-30px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '20px',
      transition: 'left 0.4s ease',
      opacity: 0,
    },
    buttonIconRight: {
      position: 'absolute',
      right: '-30px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '20px',
      transition: 'right 0.4s ease',
      opacity: 0,
    },
    footer: {
      textAlign: 'center',
      marginTop: '30px',
      color: '#64748b',
      fontSize: '14px',
      animation: 'fadeIn 1s ease-out 0.8s both',
    },
    link: {
      color: '#8b5cf6',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      position: 'relative',
      padding: '2px 4px',
    },
    linkHover: {
      color: '#06b6d4',
    },
    linkUnderline: {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: 0,
      height: '2px',
      background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)',
      transition: 'width 0.3s ease',
    },
  };

  // Keyframes animations as string
  const keyframes = `
    @keyframes backgroundFloat {
      0% {
        transform: scale(1) rotate(0deg);
      }
      100% {
        transform: scale(1.1) rotate(2deg);
      }
    }
    
    @keyframes floatEmojis {
      from {
        transform: translateX(100%) rotate(0deg);
      }
      to {
        transform: translateX(-100%) rotate(360deg);
      }
    }
    
    @keyframes containerAppear {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes gradientShift {
      0%, 100% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
    }
    
    @keyframes rotateGradient {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    
    @keyframes fieldAppear {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes buttonAppear {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    
    @keyframes sparkle {
      0%, 100% {
        opacity: 0.3;
        transform: scale(1);
      }
      50% {
        opacity: 1;
        transform: scale(1.2);
      }
    }
    
    @keyframes shake {
      0%, 100% {
        transform: translateX(0);
      }
      25% {
        transform: translateX(-5px);
      }
      75% {
        transform: translateX(5px);
      }
    }
  `;

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signIn(email, password);
      setAlertType('success');
      setAlertMessage('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      setAlertType('error');
      setAlertMessage(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // Redirect if already logged in
  if (isAuthenticated) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  return (
    <>
      <style>{keyframes}</style>
      <div style={styles.page}>
        <div style={styles.backgroundPattern}></div>
        <div style={styles.floatingEmojis}>🎁✨🌟💫⭐</div>

        <div style={styles.container}>
          <div 
            style={styles.box}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={styles.boxGlow}></div>

            <h1 style={styles.title}>
              Welcome Back
              <span style={{ display: 'inline-block', animation: 'wave 2.5s ease-in-out infinite' }}>👋</span>
            </h1>
            <p style={styles.subtitle}>
              <span style={{ ...styles.subtitleEmoji, left: '-10px', top: '-10px', animation: 'sparkle 3s ease-in-out infinite' }}>✨</span>
              Login with your college email
              <span style={{ ...styles.subtitleEmoji, right: '-10px', bottom: '-10px', animation: 'sparkle 3s ease-in-out infinite reverse' }}>🌟</span>
            </p>

            <Alert
              type={alertType}
              message={alertMessage}
              onClose={() => {
                setAlertType('');
                setAlertMessage('');
              }}
            />

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={{ ...styles.formGroup, animationDelay: '0.1s' }}>
                <label htmlFor="email" style={styles.label}>
                  <span style={styles.labelIcon}>📧</span>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#8b5cf6';
                    e.currentTarget.style.boxShadow = '0 0 0 5px rgba(139, 92, 246, 0.1), 0 4px 20px rgba(139, 92, 246, 0.2)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.1)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.05)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                />
              </div>

              <div style={{ ...styles.formGroup, animationDelay: '0.2s' }}>
                <label htmlFor="password" style={styles.label}>
                  <span style={styles.labelIcon}>🔒</span>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#8b5cf6';
                    e.currentTarget.style.boxShadow = '0 0 0 5px rgba(139, 92, 246, 0.1), 0 4px 20px rgba(139, 92, 246, 0.2)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.1)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.05)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  ...styles.button,
                  ...(loading ? styles.buttonDisabled : {}),
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 25px 45px -5px rgba(139, 92, 246, 0.6)';
                    e.currentTarget.style.backgroundPosition = '100% 50%';
                    e.currentTarget.querySelector('.button-icon-left').style.left = '20px';
                    e.currentTarget.querySelector('.button-icon-left').style.opacity = '1';
                    e.currentTarget.querySelector('.button-icon-right').style.right = '20px';
                    e.currentTarget.querySelector('.button-icon-right').style.opacity = '1';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 15px 35px -5px rgba(139, 92, 246, 0.4)';
                    e.currentTarget.style.backgroundPosition = '0% 50%';
                    e.currentTarget.querySelector('.button-icon-left').style.left = '-30px';
                    e.currentTarget.querySelector('.button-icon-left').style.opacity = '0';
                    e.currentTarget.querySelector('.button-icon-right').style.right = '-30px';
                    e.currentTarget.querySelector('.button-icon-right').style.opacity = '0';
                  }
                }}
              >
                <span className="button-icon-left" style={styles.buttonIcon}>✨</span>
                {loading ? (
                  <>
                    <span style={{ marginRight: '10px' }}>⏳</span>
                    Logging in...
                  </>
                ) : 'Login'}
                <span className="button-icon-right" style={styles.buttonIconRight}>🌟</span>
              </button>
            </form>

            <p style={styles.footer}>
              Don't have an account?{' '}
              <Link
                to="/signup"
                style={styles.link}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#06b6d4';
                  e.currentTarget.querySelector('.link-underline').style.width = '100%';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#8b5cf6';
                  e.currentTarget.querySelector('.link-underline').style.width = '0';
                }}
              >
                Sign up here
                <span className="link-underline" style={styles.linkUnderline}></span>
              </Link>
            </p>
          </div>
        </div>

        {/* Add hover styles for form group labels */}
        <style>{`
          .form-group:hover label span {
            opacity: 1;
            animation: sparkle 1s ease-in-out infinite;
          }
        `}</style>
      </div>
    </>
  );
};

export default LoginPage;