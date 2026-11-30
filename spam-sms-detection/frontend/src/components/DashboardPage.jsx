// Dashboard Page Component
// Shows statistics and model performance metrics

import React, { useState, useEffect } from 'react';
import { getDashboardData } from '../services/api';

const DashboardPage = () => {
  // State management
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load dashboard data
  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      
      const data = await getDashboardData();
      setDashboardData(data);
      
      console.log('Dashboard data loaded:', data);
    } catch (err) {
      setError(err.message);
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadDashboard();
  }, []);

  // Calculate percentage for progress bars
  const getPercentage = (value, total) => {
    return total > 0 ? (value / total) * 100 : 0;
  };

  return (
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">
        Overview of predictions and model performance
      </p>

      {/* Error Display */}
      {error && (
        <div className="error">
          {error}
          <button 
            onClick={loadDashboard}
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
            📊 Loading dashboard data...
          </div>
        </div>
      )}

      {/* Dashboard Content */}
      {!loading && !error && dashboardData && (
        <>
          {/* Prediction Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{dashboardData.statistics.total}</div>
              <div className="stat-label">Total Predictions</div>
            </div>
            
            <div className="stat-card spam">
              <div className="stat-number">{dashboardData.statistics.spam}</div>
              <div className="stat-label">Spam Messages</div>
              <div style={{fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7}}>
                {dashboardData.statistics.percentages.spam.toFixed(1)}% of total
              </div>
            </div>
            
            <div className="stat-card ham">
              <div className="stat-number">{dashboardData.statistics.ham}</div>
              <div className="stat-label">Ham Messages</div>
              <div style={{fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7}}>
                {dashboardData.statistics.percentages.ham.toFixed(1)}% of total
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-number">{dashboardData.statistics.recentPredictions}</div>
              <div className="stat-label">Recent Predictions</div>
              <div style={{fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7}}>
                Last 7 days
              </div>
            </div>
          </div>

          {/* Spam vs Ham Visualization */}
          {dashboardData.statistics.total > 0 && (
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              marginBottom: '2rem'
            }}>
              <h3 style={{marginBottom: '1.5rem', color: '#333'}}>
                📊 Spam vs Ham Distribution
              </h3>
              
              {/* Progress Bar Visualization */}
              <div style={{marginBottom: '2rem'}}>
                <div style={{
                  display: 'flex',
                  height: '40px',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '2px solid #e2e8f0'
                }}>
                  <div style={{
                    flex: dashboardData.statistics.ham,
                    background: 'linear-gradient(135deg, #51cf66, #40c057)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    {dashboardData.statistics.ham > 0 && `HAM (${dashboardData.statistics.percentages.ham.toFixed(1)}%)`}
                  </div>
                  <div style={{
                    flex: dashboardData.statistics.spam,
                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    {dashboardData.statistics.spam > 0 && `SPAM (${dashboardData.statistics.percentages.spam.toFixed(1)}%)`}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2rem',
                fontSize: '0.9rem'
              }}>
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    background: 'linear-gradient(135deg, #51cf66, #40c057)',
                    borderRadius: '50%'
                  }}></div>
                  <span>Ham (Legitimate)</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                    borderRadius: '50%'
                  }}></div>
                  <span>Spam</span>
                </div>
              </div>
            </div>
          )}

          {/* Model Performance Information */}
          {dashboardData.modelInfo && (
            <div className="model-info">
              <h3>🤖 Model Performance Metrics</h3>
              <div style={{marginBottom: '1rem', color: '#666'}}>
                Model: {dashboardData.modelInfo.modelType}
              </div>
              
              <div className="model-metrics">
                <div className="metric">
                  <div className="metric-value">
                    {dashboardData.modelInfo.accuracy}%
                  </div>
                  <div className="metric-label">Accuracy</div>
                </div>
                
                <div className="metric">
                  <div className="metric-value">
                    {dashboardData.modelInfo.precision}%
                  </div>
                  <div className="metric-label">Precision</div>
                </div>
                
                <div className="metric">
                  <div className="metric-value">
                    {dashboardData.modelInfo.recall}%
                  </div>
                  <div className="metric-label">Recall</div>
                </div>
                
                <div className="metric">
                  <div className="metric-value">
                    {dashboardData.modelInfo.f1Score}%
                  </div>
                  <div className="metric-label">F1-Score</div>
                </div>
              </div>

              {/* Model Info */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'white',
                borderRadius: '6px',
                fontSize: '0.9rem',
                color: '#666'
              }}>
                <div><strong>Training Date:</strong> {dashboardData.modelInfo.trainingDate}</div>
                <div style={{marginTop: '0.5rem'}}>
                  <strong>Algorithm:</strong> TF-IDF vectorization with Multinomial Naive Bayes classifier
                </div>
              </div>
            </div>
          )}

          {/* No Data Message */}
          {dashboardData.statistics.total === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '3rem',
              color: '#666'
            }}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📈</div>
              <h3>No Prediction Data Yet</h3>
              <p>Start making SMS predictions to see statistics and analytics here!</p>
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

          {/* Refresh Button */}
          <div style={{textAlign: 'center', marginTop: '2rem'}}>
            <button
              onClick={loadDashboard}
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
              {loading ? 'Refreshing...' : '🔄 Refresh Data'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;