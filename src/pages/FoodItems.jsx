import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { uploadToCloudinary } from '../utils/cloudinary';

export default function FoodItems() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    emoji: '🍕',
  });

  useEffect(() => {
    fetchFoodItems();
  }, []);

  const fetchFoodItems = async () => {
    try {
      setLoading(true);
      const foodItemsSnapshot = await getDocs(collection(db, 'foodItems'));
      const foodItemsData = foodItemsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFoodItems(foodItemsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching food items:', error);
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = null;
      
      if (imageFile) {
        setUploadingImage(true);
        const uploadResult = await uploadToCloudinary(imageFile);
        setUploadingImage(false);
        
        if (uploadResult.success) {
          imageUrl = uploadResult.url;
        }
      }

      await addDoc(collection(db, 'foodItems'), {
        ...formData,
        price: Number(formData.price),
        imageUrl: imageUrl,
        available: true,
        rating: 4.5,
        createdAt: new Date(),
      });

      alert('Food item created successfully!');
      setShowModal(false);
      setFormData({ name: '', price: '', category: '', description: '', emoji: '🍕' });
      setImageFile(null);
      setImagePreview(null);
      fetchFoodItems();
    } catch (error) {
      console.error('Error creating food item:', error);
      alert('Error creating food item: ' + error.message);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await updateDoc(doc(db, 'foodItems', id), {
        available: !currentStatus,
      });
      setFoodItems(foodItems.map(item =>
        item.id === id ? { ...item, available: !currentStatus } : item
      ));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        await deleteDoc(doc(db, 'foodItems', id));
        setFoodItems(foodItems.filter(item => item.id !== id));
        alert('Food item deleted successfully!');
      } catch (error) {
        console.error('Error deleting food item:', error);
        alert('Error deleting food item: ' + error.message);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading food items...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Food Items Management</h1>

      <div style={{ marginBottom: '24px' }}>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Add New Food Item
        </button>
      </div>

      {foodItems.length === 0 ? (
        <div style={{ padding: '60px', textAlign: 'center', color: '#999', background: 'white', borderRadius: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🍕</div>
          <div>No food items yet</div>
          <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => setShowModal(true)}>
            Create Your First Food Item
          </button>
        </div>
      ) : (
        <div className="grid-container">
          {foodItems.map((item) => (
            <div key={item.id} className="grid-card">
              <div className="grid-card-image">
                {item.imageUrl ? (
                  <img 
                    src={item.imageUrl} 
                    alt={item.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover' 
                    }}
                  />
                ) : (
                  <span style={{ fontSize: '80px' }}>{item.emoji || '🍕'}</span>
                )}
              </div>
              <div className="grid-card-content">
                <h3 className="grid-card-title">{item.name}</h3>
                <p className="grid-card-subtitle">{item.category}</p>
                <p style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                  {item.description}
                </p>
                <div className="grid-card-footer">
                  <div className="price">₹{item.price}</div>
                  <div
                    className={`toggle-switch ${item.available ? 'active' : ''}`}
                    onClick={() => toggleStatus(item.id, item.available)}
                  />
                </div>
                <div className="action-buttons" style={{ marginTop: '16px', justifyContent: 'flex-end' }}>
                  <button className="btn-icon" onClick={() => handleDelete(item.id)}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: 'white',
            padding: '32px',
            borderRadius: '24px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
          }}>
            <h2 style={{ marginBottom: '24px' }}>Add New Food Item</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Food Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Emoji</label>
                <input
                  type="text"
                  value={formData.emoji}
                  onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                  placeholder="🍕"
                />
              </div>
              <div className="form-group">
                <label>Upload Image</label>
                <div style={{
                  border: '2px dashed #E5E5E5',
                  borderRadius: '12px',
                  padding: '30px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: imagePreview ? '#FFF' : '#F9F9F9',
                }}
                onClick={() => document.getElementById('adminImageInput').click()}
                >
                  {uploadingImage ? (
                    <>
                      <div style={{ fontSize: '36px', marginBottom: '8px' }}>⏳</div>
                      <div style={{ fontSize: '13px', color: '#666' }}>Uploading...</div>
                    </>
                  ) : imagePreview ? (
                    <>
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        style={{ 
                          maxWidth: '100%', 
                          maxHeight: '150px', 
                          borderRadius: '8px',
                          marginBottom: '8px'
                        }} 
                      />
                      <div style={{ fontSize: '12px', color: '#666' }}>Click to change</div>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '36px', marginBottom: '8px' }}>📸</div>
                      <div style={{ fontSize: '13px', color: '#666' }}>Click to upload</div>
                    </>
                  )}
                  <input
                    id="adminImageInput"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn-save" style={{ flex: 1 }}>Create</button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '16px',
                    border: '1px solid #E5E5E5',
                    borderRadius: '14px',
                    background: 'white',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
