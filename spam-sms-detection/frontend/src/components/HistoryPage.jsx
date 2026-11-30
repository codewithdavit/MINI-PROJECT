// Prediction History Page Component
// Shows all previous SMS predictions with pagination

import React, { useState, useEffect } from 'react';
import { getPredictionHistory } from '../services/api';

const HistoryPage = () => {
  // State management
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
    hasNext: false,
    hasPrev: false
  });

  // Load prediction history
  const loadHistory = async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      
      const response = await getPredictionHistory(page, pagination.limit);
      
      setPredictions(response.predictions);
      setPagination(response.pagination);
      
      console.log(`Loaded ${response.predictions.length} predictions`);
    } catch (err) {
      setError(err.message);
      console.error('Error loading history:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadHistory();
  }, []);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      loadHistory(newPage);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Truncate long messages for table display
  const truncateMessage = (message, maxLength = 50) => {
    return message.length > maxLength 
      ? message.substring(0, maxLength) + '...'
      : message;
  };

  return (
    <div className="page">
      <h1 className="page-title">Prediction History</h1>
      <p className="page-subtitle">
        View all previous SMS spam/ham predictions
      </p>

      {/* Summary Stats */}
      {!loading && predictions.length > 0 && (
        <div style={{
          background: '#f8f9fa',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <strong>Total Predictions:</strong> {pagination.total} | 
          <strong> Showing:</strong> {predictions.length} on page {pagination.page} of {pagination.pages}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="error">
          {error}
          <button 
            onClick={() => loadHistory(pagination.page)}
            style={{
              marginLeft: '1rem',
              padding: '0.5rem 1rem',
              background: '#c53030',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading">
          <div style={{fontSize: '1.2rem', marginBottom: '1rem'}}>
            📚 Loading prediction history...
          </div>
        </div>
      )}

      {/* No Predictions Message */}
      {!loading && !error && predictions.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#666'
        }}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📭</div>
          <h3>No Predictions Yet</h3>
          <p>Make your first SMS prediction to see results here!</p>
          <button 
            onClick={() => window.location.href = '/'}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Make First Prediction
          </button>
        </div>
      )}

      {/* Predictions Table */}
      {!loading && !error && predictions.length > 0 && (
        <>
          <div style={{overflowX: 'auto'}}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Message</th>
                  <th>Prediction</th>
                  <th>Confidence</th>
                  <th>Date & Time</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((pred, index) => (
                  <tr key={pred._id || index}>
                    <td>
                      <div title={pred.message}>
                        {truncateMessage(pred.message)}
                      </div>
                    </td>
                    <td>
                      <span className={`prediction-badge ${pred.prediction}`}>
                        {pred.prediction === 'spam' ? '🚨 Spam' : '✅ Ham'}
                      </span>
                    </td>
                    <td>
                      <strong>{(pred.confidence * 100).toFixed(1)}%</strong>
                    </td>
                    <td>
                      {formatDate(pred.timestamp)}
                    </td>
                    <td>
                      <button
                        onClick={() => {
                          alert(`Full Message:\n\n"${pred.message}"\n\nPrediction: ${pred.prediction.toUpperCase()}\nConfidence: ${(pred.confidence * 100).toFixed(1)}%\nTime: ${formatDate(pred.timestamp)}`);
                        }}
                        style={{
                          padding: '0.25rem 0.75rem',
                          background: '#e2e8f0',
                          border: '1px solid #cbd5e0',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.9rem'
                        }}
                      >
                        View Full
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div style={{
              marginTop: '2rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={!pagination.hasPrev}
                style={{
                  padding: '0.5rem 1rem',
                  background: pagination.hasPrev ? '#667eea' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: pagination.hasPrev ? 'pointer' : 'not-allowed'
                }}
              >
                ← Previous
              </button>

              <span style={{color: '#666', fontSize: '0.9rem'}}>
                Page {pagination.page} of {pagination.pages}
              </span>

              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={!pagination.hasNext}
                style={{
                  padding: '0.5rem 1rem',
                  background: pagination.hasNext ? '#667eea' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: pagination.hasNext ? 'pointer' : 'not-allowed'
                }}
              >
                Next →
              </button>
            </div>
          )}

          {/* Quick Stats */}
          <div style={{
            marginTop: '2rem',
            padding: '1rem',
            background: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <strong>On this page:</strong> {' '}
            {predictions.filter(p => p.prediction === 'spam').length} spam, {' '}
            {predictions.filter(p => p.prediction === 'ham').length} ham messages
          </div>
        </>
      )}

      {/* Refresh Button */}
      <div style={{textAlign: 'center', marginTop: '2rem'}}>
        <button
          onClick={() => loadHistory(pagination.page)}
          disabled={loading}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Refreshing...' : '🔄 Refresh History'}
        </button>
      </div>
    </div>
  );
};

export default HistoryPage;