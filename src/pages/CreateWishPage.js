import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { createWish } from '../services/wishService';
import { Navigate, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import '../styles/CreateWishPage.css';

/**
 * Create Wish page - Form to create new wishes
 * Users can only have one active wish at a time
 */
const CreateWishPage = () => {
  const { user, isAuthenticated, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [alertType, setAlertType] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'book',
  });

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const categories = [
    'book',
    'coffee',
    'snacks',
    'stationery',
    'help',
    'other',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim() || !formData.description.trim()) {
      setAlertType('error');
      setAlertMessage('Please fill in all fields');
      return;
    }

    if (formData.title.length < 5) {
      setAlertType('error');
      setAlertMessage('Title must be at least 5 characters');
      return;
    }

    if (formData.description.length < 10) {
      setAlertType('error');
      setAlertMessage('Description must be at least 10 characters');
      return;
    }

    setLoading(true);

    try {
      await createWish(user.uid, userData.alias, {
        title: formData.title,
        description: formData.description,
        category: formData.category,
      });

      setAlertType('success');
      setAlertMessage('Wish created successfully! Other users can now see it.');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      setAlertType('error');
      setAlertMessage(error.message || 'Failed to create wish');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-wish-page">
      <Alert
        type={alertType}
        message={alertMessage}
        onClose={() => {
          setAlertType('');
          setAlertMessage('');
        }}
      />

      <div className="create-wish-container">
        <section className="create-wish-header">
          <h1>Create a Wish 🌟</h1>
          <p>Tell the community what you wish for! Your identity will remain anonymous.</p>
        </section>

        <form onSubmit={handleSubmit} className="create-wish-form">
          <div className="form-group">
            <label htmlFor="title">Wish Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g., Coffee for Late Night Study"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <small>Give your wish a clear, specific title</small>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe why you need this wish and any details that might help..."
              rows="6"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
            <small>Be specific to help others understand your need</small>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-info">
            <h4>📋 Important Notes:</h4>
            <ul>
              <li>You can only have ONE active wish at a time</li>
              <li>Your real name and email will never be shown</li>
              <li>Only your anonymous alias ({userData?.alias}) will be visible</li>
              <li>Other users will see your wish on the Browse page</li>
            </ul>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-submit"
          >
            {loading ? 'Creating Wish...' : '✨ Create My Wish'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateWishPage;
