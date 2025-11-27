# 🚀 Mentneo Admin Panel - Setup Guide

## ✅ What's Implemented

### 🔐 Authentication System
- **Admin Login** - Secure login with Firebase Auth
- **Admin Signup** - Create new admin accounts
- **Auto-login** - Remembers logged-in admins
- **Logout** - Click profile to logout
- **Admin Verification** - Only users in `admins` collection can access

### 📊 Dashboard Features
- **Real-time Stats** from Firebase:
  - Total Orders
  - Total Revenue
  - Active Suppliers
  - Active Customers
- **Charts**:
  - Revenue line graph (12 months)
  - Order count bar chart (6 months)
- **Recent Orders Table** - Last 5 orders

### 🏪 Supplier Management
- **View All Suppliers** - Real-time data from Firestore
- **Search Suppliers** - Filter by name or category
- **Create Supplier** - Add new suppliers with form
- **Delete Supplier** - Remove suppliers
- Empty state when no suppliers exist

### 🍕 Food Items Management
- **View All Food Items** - Grid layout with real data
- **Create Food Item** - Modal form to add items
- **Toggle Status** - Enable/disable food items
- **Delete Food Item** - Remove items
- Real-time updates

### 📦 Orders Management
- **View All Orders** - Real-time order data
- **Filter by Status** - All, Pending, Completed, Cancelled
- **Order Details** - Customer, items, amount, date/time
- Sorted by newest first

### 👤 Create Admin Account
- **Add New Admins** - Create admin users
- **Role Assignment** - Super Admin, Admin, Manager, Support
- **Permissions** - Granular permission control
- **Password Validation** - Min 6 characters

## 🌐 Access the Admin Panel

**URL**: http://localhost:5174

## 🔑 First Time Setup

### Step 1: Create Your First Admin Account

1. Open http://localhost:5174
2. Click **"Create Account"**
3. Fill in:
   - Full Name
   - Email (e.g., admin@mentneo.com)
   - Password (min 6 characters)
   - Confirm Password
4. Click **"Create Admin Account"**
5. You'll be automatically logged in!

### Step 2: Update Firestore Rules

Make sure your Firestore rules allow admin operations. The rules in `mentneo-app/firestore.rules` should already be set up correctly.

Go to Firebase Console and publish the rules:
```
https://console.firebase.google.com/project/food-app-756d7/firestore/rules
```

## 📱 How to Use

### Login
1. Go to http://localhost:5174
2. Enter your email and password
3. Click **"Sign In"**

### Create Suppliers
1. Click **"Create New Supplier"** in sidebar
2. Fill in all required fields:
   - Supplier Name
   - Email
   - Phone
   - Address
   - Food Category
3. Click **"Create Supplier"**
4. View in **"Suppliers"** page

### Add Food Items
1. Click **"Food Items"** in sidebar
2. Click **"+ Add New Food Item"**
3. Fill in the modal form:
   - Food Name
   - Price
   - Category
   - Description
   - Emoji (optional)
4. Click **"Create"**
5. Toggle status on/off as needed

### Manage Orders
1. Click **"Orders"** in sidebar
2. View all orders from customers
3. Filter by status (All, Pending, Completed, Cancelled)
4. Orders update in real-time

### View Dashboard
1. Click **"Dashboard"** in sidebar
2. See real-time statistics
3. View revenue and order charts
4. Check recent orders

## 🔥 Firebase Collections Used

### `admins` Collection
```javascript
{
  name: "Admin Name",
  email: "admin@mentneo.com",
  role: "admin",
  isAdmin: true,
  createdAt: timestamp,
  permissions: {
    manageSuppliers: true,
    manageFoodItems: true,
    manageOrders: true,
    manageCustomers: true,
    viewAnalytics: true,
    manageAdmins: false
  }
}
```

### `suppliers` Collection
```javascript
{
  name: "Pizza Paradise",
  email: "contact@pizzaparadise.com",
  phone: "+91 98765 43210",
  address: "123 Main St, Mumbai",
  category: "Pizza",
  status: "active",
  createdAt: timestamp
}
```

### `foodItems` Collection
```javascript
{
  name: "Margherita Pizza",
  price: 299,
  category: "Pizza",
  description: "Classic cheese pizza",
  emoji: "🍕",
  available: true,
  rating: 4.5,
  createdAt: timestamp
}
```

### `orders` Collection
```javascript
{
  userId: "user123",
  items: [...],
  total: 638,
  status: "pending",
  createdAt: timestamp
}
```

## 🎯 Features Summary

✅ **Authentication** - Login/Signup with Firebase Auth
✅ **Real Data** - All data from Firestore (no dummy data)
✅ **CRUD Operations** - Create, Read, Update, Delete
✅ **Real-time Updates** - Data syncs automatically
✅ **Search & Filter** - Find suppliers and orders easily
✅ **Charts & Analytics** - Visual data representation
✅ **Responsive Design** - Clean, professional UI
✅ **Error Handling** - User-friendly error messages
✅ **Loading States** - Shows loading indicators
✅ **Empty States** - Helpful messages when no data

## 🔒 Security

- Only users in `admins` collection can access
- Firebase Auth for secure authentication
- Firestore rules protect data
- Admin verification on login
- Logout functionality

## 🐛 Troubleshooting

### "Access denied. Admin account required."
- Make sure you signed up (not just logged in with regular user)
- Check that your user exists in `admins` collection in Firestore
- Verify `isAdmin: true` in your admin document

### "Permission denied" errors
- Update Firestore rules from `mentneo-app/firestore.rules`
- Publish rules in Firebase Console

### Can't see data
- Make sure you're logged in
- Check Firebase Console to verify data exists
- Check browser console for errors

## 📊 Test Data

To test the admin panel:

1. **Create a supplier** first
2. **Add food items** 
3. **Place orders** from the mobile app
4. **View everything** in the admin dashboard

## 🎨 Design

- Clean white and grey interface
- Orange accent color (#F7931A)
- Modern SaaS style
- Professional typography
- Smooth animations
- Responsive layout

---

**Admin Panel is ready!** 🎉

Access it at: **http://localhost:5174**
