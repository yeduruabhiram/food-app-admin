import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase/config';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeSuppliers: 0,
    activeCustomers: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState([]);
  const [orderData, setOrderData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch orders
      const ordersSnapshot = await getDocs(collection(db, 'orders'));
      const orders = ordersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Fetch suppliers
      const suppliersSnapshot = await getDocs(collection(db, 'suppliers'));
      const suppliers = suppliersSnapshot.size;

      // Fetch users (customers)
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const users = usersSnapshot.size;

      // Calculate total revenue
      const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

      // Get recent orders (last 5)
      const ordersQuery = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc'),
        limit(5)
      );
      const recentOrdersSnapshot = await getDocs(ordersQuery);
      const recentOrdersData = recentOrdersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      }));

      // Calculate monthly revenue and orders
      const monthlyData = calculateMonthlyData(orders);

      setStats({
        totalOrders: orders.length,
        totalRevenue: totalRevenue,
        activeSuppliers: suppliers,
        activeCustomers: users,
      });
      setRecentOrders(recentOrdersData);
      setRevenueData(monthlyData.revenue);
      setOrderData(monthlyData.orders);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const calculateMonthlyData = (orders) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    
    const revenueByMonth = {};
    const ordersByMonth = {};
    
    months.forEach(month => {
      revenueByMonth[month] = 0;
      ordersByMonth[month] = 0;
    });

    orders.forEach(order => {
      const date = order.createdAt?.toDate?.() || new Date();
      if (date.getFullYear() === currentYear) {
        const month = months[date.getMonth()];
        revenueByMonth[month] += order.total || 0;
        ordersByMonth[month] += 1;
      }
    });

    return {
      revenue: months.map(month => ({ month, revenue: revenueByMonth[month] })),
      orders: months.slice(0, 6).map(month => ({ month, orders: ordersByMonth[month] })),
    };
  };

  const formatCurrency = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN');
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading dashboard data...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orange">📦</div>
          <div className="stat-info">
            <h3>Total Orders</h3>
            <div className="stat-value">{stats.totalOrders}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">💰</div>
          <div className="stat-info">
            <h3>Total Revenue</h3>
            <div className="stat-value">{formatCurrency(stats.totalRevenue)}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">🏪</div>
          <div className="stat-info">
            <h3>Active Suppliers</h3>
            <div className="stat-value">{stats.activeSuppliers}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">👥</div>
          <div className="stat-info">
            <h3>Active Customers</h3>
            <div className="stat-value">{stats.activeCustomers}</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Revenue Overview (12 Months)</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#F7931A" strokeWidth={3} dot={{ fill: '#F7931A', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Order Count (Last 6 Months)</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={orderData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Bar dataKey="orders" fill="#F7931A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="table-container">
        <div className="table-header">
          <h3 className="table-title">Recent Orders</h3>
        </div>
        {recentOrders.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
            <div>No orders yet</div>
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
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td><strong>#{order.id.slice(0, 8)}</strong></td>
                  <td>{order.userId || 'N/A'}</td>
                  <td>{order.items?.length || 0} items</td>
                  <td>
                    <span className={`status-badge ${order.status || 'pending'}`}>
                      {order.status || 'pending'}
                    </span>
                  </td>
                  <td><strong>₹{order.total || 0}</strong></td>
                  <td>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
