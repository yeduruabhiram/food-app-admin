# 🧑‍💼 Mentneo Admin Dashboard

A modern, professional admin dashboard for managing the Mentneo food delivery platform.

## 🎨 Design Features

- **Clean SaaS Style**: White (#FFFFFF) and light grey (#F7F7F7) interface
- **Orange Accents**: Primary color #F7931A throughout
- **Responsive Layout**: Optimized for 1440×900 px desktop
- **Modern UI**: Soft shadows, rounded corners, clean typography
- **Professional**: Enterprise-grade design with strong white space

## 📱 Pages Included

### 1. Dashboard (Main)
- **Analytics Cards**: Total Orders, Revenue, Suppliers, Customers
- **Charts**: Revenue line graph (12 months), Order count bar chart
- **Recent Orders Table**: Complete order management view

### 2. Supplier Management
- Table of all suppliers with filters
- Search functionality
- Add/Edit/Delete suppliers
- Status management

### 3. Food Items Management
- Grid view of all food items
- Toggle active/inactive status
- Price and supplier information
- Edit/Delete functionality

### 4. Orders Management
- Complete orders table
- Filter by status (All, Pending, Completed, Cancelled)
- Order details with customer info
- Real-time status updates

### 5. Create New Supplier
- Form with all required fields:
  - Name, Email, Phone, Address
  - Food Category selection
  - Logo upload
- Orange save button (54px height)

### 6. Create Admin Account
- Admin creation form:
  - Name, Email, Role, Password
  - Permission checkboxes
  - Role-based access control

## 🛠️ Tech Stack

- **React 19** - Latest React version
- **Vite** - Fast build tool
- **Recharts** - Beautiful charts and graphs
- **CSS3** - Custom styling with modern features

## 🚀 Getting Started

### Installation

```bash
cd mentneo-admin
npm install
```

### Run Development Server

```bash
npm run dev
```

The admin dashboard will open at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

## 📂 Project Structure

```
mentneo-admin/
├── src/
│   ├── pages/
│   │   ├── Dashboard.jsx       # Main dashboard with analytics
│   │   ├── Suppliers.jsx       # Supplier management
│   │   ├── FoodItems.jsx       # Food items grid
│   │   ├── Orders.jsx          # Orders table
│   │   ├── CreateSupplier.jsx  # New supplier form
│   │   └── CreateAdmin.jsx     # Admin creation form
│   ├── App.jsx                 # Main app with sidebar & routing
│   ├── App.css                 # Complete styling
│   └── main.jsx                # Entry point
├── index.html
└── package.json
```

## 🎯 Key Features

### Sidebar Navigation
- Fixed left sidebar (260px width)
- 11 menu items with icons
- Active state with orange highlight
- Smooth transitions

### Top Bar
- Search functionality
- Notifications bell
- Admin profile with avatar
- Light/Dark mode toggle

### Analytics Cards
- 320×160 px cards
- 20px border radius
- 16px shadow blur
- Orange accent icons

### Charts
- Revenue line graph (12 months data)
- Order count bar chart (6 months)
- Minimal grid lines
- Orange highlights

### Tables
- 64px row height
- 24px rounded container
- 20px shadow blur (8% opacity)
- Sortable columns
- Status badges

### Forms
- Clean input fields
- Validation
- File upload support
- Permission checkboxes
- 54px save button height

## 🎨 Design Specifications

### Colors
- White: `#FFFFFF`
- Light Grey: `#F7F7F7`
- Orange: `#F7931A`
- Dark Text: `#2D2D2D`
- Grey Text: `#666666`
- Border: `#E5E5E5`

### Spacing
- Outer padding: 24-32px
- Card spacing: 24px
- Form spacing: 24px
- Section margins: 32px

### Typography
- Thin, modern fonts
- Clear hierarchy
- Readable sizes
- Professional weight

### Shadows
- Cards: `0 4px 16px rgba(0, 0, 0, 0.06)`
- Tables: `0 4px 20px rgba(0, 0, 0, 0.08)`
- Buttons: Subtle on hover

## 🔥 Features to Add (Future)

- [ ] Firebase integration
- [ ] Real-time data updates
- [ ] User authentication
- [ ] Advanced analytics
- [ ] Export reports
- [ ] Notification system
- [ ] Dark mode implementation
- [ ] Mobile responsive design

## 📊 Sample Data

The dashboard includes sample data for:
- 2,847 total orders
- ₹8.2L total revenue
- 156 active suppliers
- 1,234 active customers
- 12 months revenue data
- Recent orders table

## 🎯 Usage

1. **Navigate**: Click sidebar items to switch pages
2. **Search**: Use top bar search for quick access
3. **Filter**: Use filters on tables and lists
4. **Create**: Use forms to add suppliers/admins
5. **Manage**: Edit/delete items with action buttons
6. **Toggle**: Switch food item status with toggles

---

Built with ❤️ for Mentneo - Modern Food Delivery Platform
