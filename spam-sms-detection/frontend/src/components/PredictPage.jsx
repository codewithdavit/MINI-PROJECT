// SMS Prediction Page Component
// This page allows users to enter SMS messages and get spam/ham predictions

import React, { useState } from 'react';
import { predictSMS } from '../services/api';

const PredictPage = () => {
  // State for form and results
  const [message, setMessage] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Sample messages for testing
  const sampleMessages = [
    "How are you doing today?",
    "FREE! Win $1000 now! Click here immediately!",
    "Can we meet at 5pm for dinner?",
    "Congratulations! You've won a lottery! Call now!"
  ];

  // Handle form submission
  const handlePredict = async (e) => {
    e.preventDefault();
    
    // Validate input
    if (!message.trim()) {
      setError('Please enter an SMS message');
      return;
    }

    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      // Call API to get prediction
      const result = await predictSMS(message.trim());
      setPrediction(result);
      console.log('Prediction result:', result);
    } catch (err) {
      setError(err.message);
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle sample message click
  const handleSampleClick = (sampleMessage) => {
    setMessage(sampleMessage);
    setPrediction(null);
    setError('');
  };

  // Clear form
  const handleClear = () => {
    setMessage('');
    setPrediction(null);
    setError('');
  };

  return (
    <div className="page">
      <h1 className="page-title">SMS Spam Detection</h1>
      <p className="page-subtitle">
        Enter an SMS message below to check if it's spam or ham (legitimate)
      </p>

      {/* Prediction Form */}
      <form onSubmit={handlePredict} className="predict-form">
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            SMS Message *
          </label>
          <textarea
            id="message"
            className="form-textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your SMS message here... (e.g., 'FREE! Win $1000 now!')"
            maxLength={500}
            disabled={loading}
          />
          <small style={{color: '#666', fontSize: '0.9rem'}}>
            {message.length}/500 characters
          </small>
        </div>

        {/* Action Buttons */}
        <div style={{textAlign: 'center', gap: '1rem', display: 'flex', justifyContent: 'center'}}>
          <button 
            type="submit" 
            className="btn"
            disabled={loading || !message.trim()}
          >
            {loading ? 'Analyzing...' : 'Predict SMS'}
          </button>
          {message && (
            <button 
              type="button" 
              onClick={handleClear}
              className="btn"
              style={{background: '#6c757d'}}
              disabled={loading}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {/* Sample Messages */}
      <div style={{marginTop: '2rem', textAlign: 'center'}}>
        <h3 style={{color: '#666', marginBottom: '1rem'}}>Try Sample Messages:</h3>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center'}}>
          {sampleMessages.map((sample, index) => (
            <button
              key={index}
              onClick={() => handleSampleClick(sample)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '20px',
                background: 'white',
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#f0f0f0';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'white';
              }}
            >
              {sample.substring(0, 30)}{sample.length > 30 ? '...' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading">
          <div style={{fontSize: '1.2rem', marginBottom: '1rem'}}>
            🤖 Analyzing SMS message...
          </div>
          <div>Please wait while our AI model processes your message</div>
        </div>
      )}

      {/* Prediction Result */}
      {prediction && (
        <div className={`result-card ${prediction.prediction}`}>
          <div className="result-title">Prediction Result</div>
          
          <div className="result-prediction">
            {prediction.prediction === 'spam' ? '🚨 SPAM' : '✅ HAM (Safe)'}
          </div>
          
          <div className="result-confidence">
            Confidence: {(prediction.confidence * 100).toFixed(1)}%
          </div>
          
          <div className="result-message">
            <strong>Your Message:</strong><br />
            "{prediction.message}"
          </div>

          {/* Explanation */}
          <div style={{marginTop: '1rem', fontSize: '0.9rem', opacity: 0.9}}>
            {prediction.prediction === 'spam' 
              ? 'This message shows characteristics commonly found in spam SMS (promotional language, urgency, etc.)'
              : 'This message appears to be a legitimate communication'}
          </div>

          {/* Timestamp */}
          {prediction.timestamp && (
            <div style={{marginTop: '1rem', fontSize: '0.8rem', opacity: 0.7}}>
              Analyzed at: {new Date(prediction.timestamp).toLocaleString()}
            </div>
          )}
        </div>
      )}

      {/* How It Works Section */}
      <div style={{
        marginTop: '3rem', 
        padding: '2rem', 
        background: '#f8f9fa', 
        borderRadius: '8px',
        textAlign: 'left'
      }}>
        <h3 style={{color: '#333', marginBottom: '1rem'}}>🧠 How It Works</h3>
        <ul style={{color: '#666', lineHeight: '1.6'}}>
          <li><strong>TF-IDF Vectorization:</strong> Converts your text into numerical features that the computer can understand</li>
          <li><strong>Multinomial Naive Bayes:</strong> A machine learning algorithm trained to recognize spam patterns</li>
          <li><strong>Training Data:</strong> Model learned from thousands of real spam and legitimate SMS messages</li>
          <li><strong>Confidence Score:</strong> Shows how certain the model is about its prediction</li>
        </ul>
      </div>
    </div>
  );
};

export default PredictPage;