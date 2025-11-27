import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase/config';
import './App.css';

import AdminLogin from './pages/AdminLogin';
import AdminSignup from './pages/AdminSignup';
import Dashboard from './pages/Dashboard';
import Suppliers from './pages/Suppliers';
import FoodItems from './pages/FoodItems';
import Orders from './pages/Orders';
import CreateSupplier from './pages/CreateSupplier';
import CreateAdmin from './pages/CreateAdmin';
import DeliveryAgents from './pages/DeliveryAgents';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Check if user is admin
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        if (adminDoc.exists() && adminDoc.data().isAdmin) {
          setCurrentUser({
            ...user,
            ...adminDoc.data(),
          });
        } else {
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleSignup = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      try {
        await signOut(auth);
        setCurrentUser(null);
        setCurrentPage('dashboard');
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'suppliers', label: 'Suppliers', icon: '🏪' },
    { id: 'hotels', label: 'Hotels', icon: '🏨' },
    { id: 'foodItems', label: 'Food Items', icon: '🍕' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'deliveryAgents', label: 'Delivery Agents', icon: '🚴' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'revenue', label: 'Revenue', icon: '💰' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'createSupplier', label: 'Create New Supplier', icon: '➕' },
    { id: 'createAdmin', label: 'Create Admin Account', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'suppliers':
        return <Suppliers />;
      case 'foodItems':
        return <FoodItems />;
      case 'orders':
        return <Orders />;
      case 'deliveryAgents':
        return <DeliveryAgents />;
      case 'createSupplier':
        return <CreateSupplier />;
      case 'createAdmin':
        return <CreateAdmin />;
      default:
        return <Dashboard />;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#F7F7F7',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
          <div style={{ fontSize: '18px', color: '#666' }}>Loading...</div>
        </div>
      </div>
    );
  }

  // Show login/signup if not authenticated
  if (!currentUser) {
    if (showSignup) {
      return (
        <AdminSignup
          onSignup={handleSignup}
          onSwitchToLogin={() => setShowSignup(false)}
        />
      );
    }
    return (
      <AdminLogin
        onLogin={handleLogin}
        onSwitchToSignup={() => setShowSignup(true)}
      />
    );
  }

  // Show admin dashboard if authenticated
  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            Ment<span>neo</span>
          </div>
        </div>
        <div className="sidebar-menu">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <div className="topbar">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search..." />
          </div>
          <div className="topbar-right">
            <button className="icon-button" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button className="icon-button">
              🔔
            </button>
            <div className="admin-profile" onClick={handleLogout} style={{ cursor: 'pointer' }}>
              <div className="admin-avatar">
                {currentUser.name?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div>
                <div className="admin-name">{currentUser.name || 'Admin'}</div>
                <div style={{ fontSize: '11px', color: '#999' }}>Click to logout</div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="dashboard-content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;
