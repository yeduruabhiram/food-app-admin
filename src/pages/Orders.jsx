import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const ordersQuery = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc')
      );
      const ordersSnapshot = await getDocs(ordersQuery);
      const ordersData = ordersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      }));
      setOrders(ordersData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const filteredOrders = filterStatus === 'all'
    ? orders
    : orders.filter(order => order.status === filterStatus);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN');
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading orders...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Orders Management</h1>

      <div className="table-container">
        <div className="table-header">
          <div>
            <h3 className="table-title">All Orders</h3>
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setFilterStatus('all')}
                style={{
                  padding: '6px 16px',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  background: filterStatus === 'all' ? '#F7931A' : 'white',
                  color: filterStatus === 'all' ? 'white' : '#666',
                  cursor: 'pointer',
                }}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                style={{
                  padding: '6px 16px',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  background: filterStatus === 'pending' ? '#F7931A' : 'white',
                  color: filterStatus === 'pending' ? 'white' : '#666',
                  cursor: 'pointer',
                }}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('completed')}
                style={{
                  padding: '6px 16px',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  background: filterStatus === 'completed' ? '#F7931A' : 'white',
                  color: filterStatus === 'completed' ? 'white' : '#666',
                  cursor: 'pointer',
                }}
              >
                Completed
              </button>
              <button
                onClick={() => setFilterStatus('cancelled')}
                style={{
                  padding: '6px 16px',
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  background: filterStatus === 'cancelled' ? '#F7931A' : 'white',
                  color: filterStatus === 'cancelled' ? 'white' : '#666',
                  cursor: 'pointer',
                }}
              >
                Cancelled
              </button>
            </div>
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Total: {filteredOrders.length} orders
          </div>
        </div>
        
        {filteredOrders.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
            <div>No orders found</div>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td><strong>#{order.id.slice(0, 8)}</strong></td>
                  <td>{order.userId?.slice(0, 8) || 'N/A'}</td>
                  <td>{order.items?.length || 0} items</td>
                  <td>
                    <span className={`status-badge ${order.status || 'pending'}`}>
                      {order.status || 'pending'}
                    </span>
                  </td>
                  <td><strong>₹{order.total || 0}</strong></td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{formatTime(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
