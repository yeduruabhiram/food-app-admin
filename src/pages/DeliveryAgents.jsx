import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import './DeliveryAgents.css';

export default function DeliveryAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, online, offline

  useEffect(() => {
    const q = query(collection(db, 'deliveryAgents'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const agentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        lastLoginAt: doc.data().lastLoginAt?.toDate(),
      }));
      setAgents(agentsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredAgents = agents.filter(agent => {
    if (filter === 'online') return agent.isOnline;
    if (filter === 'offline') return !agent.isOnline;
    return true;
  });

  const getStatusColor = (isOnline) => {
    return isOnline ? '#10b981' : '#6b7280';
  };

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (loading) {
    return <div className="loading">Loading delivery agents...</div>;
  }

  return (
    <div className="delivery-agents-container">
      <div className="page-header">
        <h1>🚴 Delivery Agents</h1>
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-value">{agents.length}</div>
            <div className="stat-label">Total Agents</div>
          </div>
          <div className="stat-card online">
            <div className="stat-value">{agents.filter(a => a.isOnline).length}</div>
            <div className="stat-label">Online Now</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {agents.reduce((sum, a) => sum + (a.totalDeliveries || 0), 0)}
            </div>
            <div className="stat-label">Total Deliveries</div>
          </div>
        </div>
      </div>

      <div className="filter-tabs">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All ({agents.length})
        </button>
        <button 
          className={filter === 'online' ? 'active' : ''} 
          onClick={() => setFilter('online')}
        >
          Online ({agents.filter(a => a.isOnline).length})
        </button>
        <button 
          className={filter === 'offline' ? 'active' : ''} 
          onClick={() => setFilter('offline')}
        >
          Offline ({agents.filter(a => !a.isOnline).length})
        </button>
      </div>

      <div className="agents-grid">
        {filteredAgents.map(agent => (
          <div key={agent.id} className="agent-card">
            <div className="agent-header">
              <div className="agent-avatar">
                <span className="avatar-icon">🚴</span>
                <span 
                  className="status-indicator" 
                  style={{ backgroundColor: getStatusColor(agent.isOnline) }}
                />
              </div>
              <div className="agent-info">
                <h3>{agent.name}</h3>
                <p className="agent-email">{agent.email}</p>
                <p className="agent-phone">📱 {agent.phone}</p>
              </div>
            </div>

            <div className="agent-details">
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className={`status-badge ${agent.isOnline ? 'online' : 'offline'}`}>
                  {agent.isOnline ? '🟢 Online' : '⚫ Offline'}
                </span>
              </div>

              {agent.vehicleType && (
                <div className="detail-row">
                  <span className="detail-label">Vehicle:</span>
                  <span>{agent.vehicleType} - {agent.vehicleNumber || 'N/A'}</span>
                </div>
              )}

              <div className="detail-row">
                <span className="detail-label">Total Deliveries:</span>
                <span className="highlight">{agent.totalDeliveries || 0}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Rating:</span>
                <span>⭐ {agent.rating?.toFixed(1) || '5.0'}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Joined:</span>
                <span>{formatDate(agent.createdAt)}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Last Login:</span>
                <span>{formatDate(agent.lastLoginAt)}</span>
              </div>

              {agent.currentOrderId && (
                <div className="detail-row current-order">
                  <span className="detail-label">Current Order:</span>
                  <span className="order-id">#{agent.currentOrderId.slice(-6)}</span>
                </div>
              )}
            </div>

            <div className="agent-actions">
              <button className="btn-view">View Details</button>
              <button className="btn-contact">Contact</button>
            </div>
          </div>
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="empty-state">
          <p>No delivery agents found</p>
        </div>
      )}
    </div>
  );
}
