import { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const suppliersSnapshot = await getDocs(collection(db, 'suppliers'));
      const suppliersData = suppliersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSuppliers(suppliersData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await deleteDoc(doc(db, 'suppliers', id));
        setSuppliers(suppliers.filter(s => s.id !== id));
        alert('Supplier deleted successfully!');
      } catch (error) {
        console.error('Error deleting supplier:', error);
        alert('Error deleting supplier: ' + error.message);
      }
    }
  };

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading suppliers...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Supplier Management</h1>

      <div className="table-container">
        <div className="table-header">
          <div>
            <h3 className="table-title">All Suppliers ({suppliers.length})</h3>
            <input
              type="text"
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                border: '1px solid #E5E5E5',
                borderRadius: '8px',
                width: '300px',
              }}
            />
          </div>
          <button className="btn-primary" onClick={() => window.location.hash = 'createSupplier'}>
            + Add New Supplier
          </button>
        </div>
        
        {filteredSuppliers.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏪</div>
            <div>No suppliers found</div>
            <button 
              className="btn-primary" 
              style={{ marginTop: '20px' }}
              onClick={() => window.location.hash = 'createSupplier'}
            >
              Create Your First Supplier
            </button>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Supplier Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Category</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td><strong>{supplier.name}</strong></td>
                  <td>{supplier.email}</td>
                  <td>{supplier.phone}</td>
                  <td>{supplier.category}</td>
                  <td>{supplier.address}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Delete" onClick={() => handleDelete(supplier.id)}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
