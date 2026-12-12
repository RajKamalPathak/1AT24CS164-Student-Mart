# Student Mart

**Student Mart** is a full-stack **MERN (MongoDB, Express, React, Node.js)** campus e-commerce platform built for university students and store administrators. It provides a category-organized stationery & academic gear storefront with direct hostel delivery, saved payment cards, and a separate role-protected Admin Operations Portal.

---

## Key Features

### 1. Portal Selection Entry (`/`)
- Dedicated welcome gateway allowing users to choose between the **Student Mart Storefront** and the **Admin Operations Portal** right at launch.

### 2. Student Storefront Portal (`/store`, `/products`, `/cart`, `/checkout`, `/orders`, `/account`)
- **Sidebar-First Navigation**: Persistent sidebar layout (`Home`, `Stationery & Products`, `My Cart`, `My Orders`, `Account & Profile`, `Credit & Debit Cards`, and `Switch Portal`) with a responsive mobile drawer.
- **Category-Sorted Catalog**: 16+ curated campus products (scientific calculators, spiral notebooks, gel pens, cotton lab coats, drafting kits, study lamps, and USB OTG drives) grouped into academic categories (`Notebooks & Paper`, `Writing & Pens`, `Calculators & Tech`, `Lab & Engineering`, `Art & Drafting`, `Study & Dorm`) with live search, sorting, and quick-view specification modals.
- **Cart & Campus Checkout**: Real-time cart badge, quantity controls, free hostel delivery threshold (`₹299+`), coupon codes (`SEMESTER10`), and checkout supporting **Saved Cards**, **New Card (with optional save)**, or **Cash on Campus Delivery**.
- **Student Account & Credit Card Management**:
  - Update personal details (full name, student roll/ID, department, phone, hostel room address).
  - Change password securely (verified and hashed with `bcryptjs`).
  - Save, view masked cards (`•••• •••• •••• 4242`), set a default card, and delete cards.
- **Authenticated Routes**: `/checkout`, `/orders`, and `/account` are protected by `ProtectedRoute` and redirect unauthenticated users cleanly to `/login`.

### 3. Admin Operations Portal (`/admin/login`, `/admin/*`)
- **Role-Based Access Control**: Protected by `AdminRoute` on the frontend and `protect` + `adminOnly` JWT middleware on the backend (`role === 'admin'`).
- **Store Overview (`/admin`)**: Live metrics for total products, orders, campus revenue, registered students, and low-stock watch (`<= 10` units).
- **Add New Product (`/admin/add-product`)**: Publish new stationery or lab items with image presets and a live storefront card preview.
- **Inventory Manager (`/admin/products`)**: Search, edit product pricing/stock/details, or delete items from the catalog.
- **Order Fulfillment (`/admin/orders`)**: View all student orders and update delivery status (`Order Placed` -> `Packed at Student Mart` -> `Out for Campus Delivery` -> `Delivered`).
- **Account Management (`/admin/students`)**: View registered accounts and delete customer (`student`) accounts (while protecting administrator accounts).

---

## Tech Stack

- **Frontend**: React 19, Vite, React Router DOM v7, Axios, Lucide React, Custom CSS (`Inter` typography)
- **Backend**: Node.js, Express 5, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database**: MongoDB (Local MongoDB or Cloud MongoDB Atlas)
- **Deployment Target**: Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)

---

## Project Structure

```text
React Lab/
├── backend/
│   ├── config/db.js              # MongoDB connection (Local & Atlas)
│   ├── controllers/              # Auth, User, Card, Product, Order, Admin controllers
│   ├── data/productsData.js      # Initial 16 student stationery & lab products
│   ├── middleware/               # JWT protect, adminOnly, 404 & error handlers
│   ├── models/                   # Mongoose schemas (User, Product, Card, Order)
│   ├── routes/                   # Express REST API routes (/api/*)
│   ├── seeder.js                 # Database seeder (products, demo student, admin)
│   ├── server.js                 # Express app entry & auto-seeding
│   ├── .env.example              # Backend environment template
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── components/           # Layout, Sidebar, AdminLayout, BrandLogo, Route Guards
│   │   ├── context/              # AuthContext, CartContext, ToastContext
│   │   ├── pages/                # PortalGateway, Home, Products, Cart, Checkout, Orders, Account, Auth
│   │   │   └── admin/            # AdminLogin, Dashboard, AddProduct, Products, Orders, Students
│   │   ├── services/api.js       # Axios client with JWT interceptor & URL normalizer
│   │   ├── App.jsx               # Application routing
│   │   └── index.css             # Complete design system & responsive styles
│   ├── vercel.json               # SPA rewrite rules for Vercel
│   ├── .env.example              # Frontend environment template
│   └── package.json
├── DEPLOYMENT_GUIDE.md           # Step-by-step Atlas + Render + Vercel deployment guide
├── render.yaml                   # Render blueprint for backend deployment
├── package.json                  # Root concurrently runner (`npm run dev`)
└── README.md
```

---

## Local Setup & Running

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI in `backend/.env`)

### 1. Install All Dependencies
From the project root:
```bash
npm run install-all
```

### 2. Configure Environment Variables
Create `backend/.env` (see `backend/.env.example`) and `Frontend/.env` (see `Frontend/.env.example`):

**`backend/.env`**:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_mart
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**`Frontend/.env`**:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Seed the Database (Optional — also auto-seeds on boot)
```bash
npm run seed
```

### 4. Start Both Frontend & Backend Together
Run a single command from the project root:
```bash
npm run dev
```
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000` (`http://localhost:5000/api/health`)

---

## Demo Accounts

- **Student Portal (`/login`)**:
  - **Email**: `student@campus.edu`
  - **Password**: `password123`
- **Admin Portal (`/admin/login`)**:
  - **Email**: `admin@campus.edu`
  - **Password**: `admin123`

*(Both login pages include a one-click **Auto-fill** option for quick testing.)*

---

## REST API Reference

| Group | Method & Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **Health** | `GET /api/health` | Public | Server & MongoDB connection status |
| **Auth** | `POST /api/auth/register` | Public | Register a new student account |
| **Auth** | `POST /api/auth/login` | Public | Authenticate user & return JWT |
| **Auth** | `GET /api/auth/me` | Private | Get current authenticated profile |
| **User** | `PUT /api/user/profile` | Private | Update student profile details |
| **User** | `PUT /api/user/change-password` | Private | Change account password |
| **Cards** | `GET /api/cards` | Private | Get saved cards for current user |
| **Cards** | `POST /api/cards` | Private | Add a new masked payment card |
| **Cards** | `PUT /api/cards/:id/default` | Private | Set a card as default |
| **Cards** | `DELETE /api/cards/:id` | Private | Delete a saved card |
| **Products** | `GET /api/products` | Public | List products (filter, search, sort) |
| **Products** | `GET /api/products/categories` | Public | Get categories with product counts |
| **Products** | `GET /api/products/:id` | Public | Get single product details |
| **Products** | `POST /api/products` | Admin | Create a new product |
| **Products** | `PUT /api/products/:id` | Admin | Update product details or stock |
| **Products** | `DELETE /api/products/:id` | Admin | Delete a product |
| **Orders** | `POST /api/orders` | Private | Place order & decrement stock |
| **Orders** | `GET /api/orders/myorders` | Private | Get orders for current student |
| **Orders** | `GET /api/orders/:id` | Private | Get single order details |
| **Orders** | `GET /api/orders` | Admin | List all campus orders |
| **Orders** | `PUT /api/orders/:id/status` | Admin | Update order delivery status |
| **Admin** | `GET /api/admin/stats` | Admin | Get catalog, order, revenue & user stats |
| **Admin** | `GET /api/admin/users` | Admin | List all registered accounts |
| **Admin** | `DELETE /api/admin/users/:id` | Admin | Delete a customer account & its cards |

---

## Cloud Deployment

Full step-by-step instructions for deploying **MongoDB Atlas + Render + Vercel** are documented in [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md).
