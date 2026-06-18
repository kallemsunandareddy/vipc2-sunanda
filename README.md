# Novamart — Project Documentation

A MERN Stack Web Application for E-Commerce and Order Management.

**Prepared by:** Kallem Sunanda  
**Role:** Full Stack Developer (Frontend, Backend, Database, Documentation)  

---

## 1. Introduction

### 1.1 Project Title
Novamart

### 1.2 Team Members
| Name | Role |
| :--- | :--- |
| Kallem Sunanda | Full Stack Developer (Frontend, Backend, Database, Documentation) |

This is an individually developed project, with the sole contributor responsible for end-to-end design, development, testing, and deployment of the application.

---

## 2. Project Overview

### 2.1 Purpose
Novamart is a web-based e-commerce application that allows customers to browse items by category, manage a wishlist, add products to a shopping cart, submit orders using a secure mockup payment workflow, and track their status in real time. The system connects two types of users:
1. **Customers (Users)**: Browse products, manage their wishlist, manage a shopping cart, complete checkouts, and review/cancel orders from their profile.
2. **Administrators (Admins)**: Manage product inventories, review user accounts, track sales statistics, and manage order fulfillment statuses (e.g., transition orders through Shipped, Delivered, or Cancelled status).

The goal of the project is to replace traditional or disjointed buying workflows with a transparent, trackable, and centrally managed digital e-commerce store.

### 2.2 Key Features

#### User Registration & Profile Management
* Secure sign-up using email and password, with passwords hashed using `bcrypt` before storage.
* User profile stores name, email, and role (user or admin).
* Session persistence using JSON Web Tokens (JWT) stored in the browser's `localStorage` so the session survives page refreshes.

#### Product Catalog & Filtering
* Users can view products filtered by categories (Mobiles, Electronics, Fashion, Sports Equipments, Groceries) and search by keyword.
* Wishlist feature to save favorite items for later.

#### Shopping Cart & Checkout
* Interactive shopping cart allowing users to update quantities or remove items.
* Checkout form that collects shipping details and handles mock Stripe card transactions securely.

#### Admin Dashboard Controls
* Overview of system statistics (Total Sales, Total Orders, Total Users, and Total Products).
* Fulfillment panel to update order statuses (`Pending` -> `Processing` -> `Shipped` -> `Delivered` -> `Cancelled`).
* User administration panel to review and delete user accounts.

---

## 3. Architecture

The application follows the MERN stack architecture (MongoDB, Express.js, React, Node.js) in a client-server model.

### 3.1 Frontend Architecture (React)
The frontend is built using React with Vite as the build tool, organized around dynamic, state-driven page views:
* **Routing**: Conditional page rendering controls transition between Home, Products, Cart, Login, Register, Profile, and AdminDashboard.
* **State Management**: Built-in hooks (`useState`, `useEffect`) manage component state; global shopping cart operations are handled via a global `CartContext`.
* **API Communication**: The frontend interacts with backend endpoints via HTTP requests, with the JWT token attached in the `Authorization: Bearer <token>` header for protected endpoints.
* **Styling**: Premium styled layouts, Google Fonts (Inter/Outfit), and gradients for a modern look and feel.

### 3.2 Backend Architecture (Node.js + Express.js)
The backend exposes a RESTful API built with Express.js running on Node.js. It is organized into three layers:
* **Models**: Mongoose schemas define the structure of data stored in MongoDB (User, Product, Category, Order).
* **Middleware**: A custom authorization middleware (`auth.js`) intercepts protected routes to verify the JWT signature and inject the user context (`req.user`).
* **Routes**: Modular route handlers group logic for auth, users, products, categories, orders, and payments.

### 3.3 Database (MongoDB)
MongoDB stores all application data as JSON-like documents across four collections:

| Collection | Key Fields | Purpose |
| :--- | :--- | :--- |
| **users** | `name`, `email`, `password`, `role`, `wishlist` | Stores user profiles, credentials, and favorite products. |
| **products** | `name`, `description`, `price`, `category`, `imageUrl` | Contains the inventory of products available for purchase. |
| **categories** | `name`, `image` | Maps available catalog categories. |
| **orders** | `userId`, `customerEmail`, `items`, `totalAmount`, `status`, `paymentMethod`, `shippingAddress` | Logs transactions, purchased items, shipping locations, and fulfillment states. |

---

## 4. Setup Instructions

### 4.1 Prerequisites
* Node.js (v18 or later) and npm
* MongoDB (local installation via Compass or MongoDB Atlas cloud cluster)
* Git

### 4.2 Installation Steps
1. **Clone the repository**:
   ```bash
   git clone https://github.com/kallemsunandareddy/Smart_Bridge_3 novamart
   cd novamart
   ```
2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```
3. **Create a `.env` file** inside the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/novamart
   JWT_SECRET=your_jwt_secret_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```
4. **Install frontend dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```
5. **Ensure MongoDB is running** on your local machine.

---

## 5. Folder Structure

### 5.1 Client (Frontend) Structure
```
frontend/
  index.html            - HTML entry point (title: Novamart)
  vite.config.js        - Vite configuration
  package.json          - Frontend dependencies & scripts
  src/
    main.jsx            - React bootstrap script
    App.jsx             - Core router & page controller
    index.css           - Global styling & premium visual layouts
    components/
      Header.jsx        - Nav header, logo, page routing, and logout action
      HeroBanner.jsx    - Jumbotron with call-to-actions
      CategoryGrid.jsx  - Grid showcasing product categories
      ProductList.jsx   - Product cards, category selection, and search
      Cart.jsx          - Cart overview, item quantity editors, checkout form
      Login.jsx         - Sign-in form
      Register.jsx      - Sign-up form
      Profile.jsx       - Customer info and order tracking list
      AdminDashboard.jsx- Admin operations, stats, orders, and user list
    context/
      CartContext.jsx   - Cart global context & actions (add, remove, clear)
```

### 5.2 Server (Backend) Structure
```
backend/
  server.js             - Server entry point
  index.js              - DB connection, seeding logic, API router bindings
  forceSeed.js          - Helper script to reset/seed catalog
  clearDb.js            - Helper script to clear collections
  package.json          - Backend dependencies & npm scripts
  middleware/
    auth.js             - Validates JWT and appends user to request object
  models/
    User.js             - Mongoose User schema (User / Admin)
    Product.js          - Mongoose Product schema
    Category.js         - Mongoose Category schema
    Order.js            - Mongoose Order schema (includes OrderItem embedded schema)
  routes/
    authRoutes.js       - Registration and Login handlers
    userRoutes.js       - Profile and wishlist updates
    productRoutes.js    - Product catalog CRUD handlers
    categoryRoutes.js   - Category catalog CRUD handlers
    orderRoutes.js      - Order generation, user listing, status updates
    paymentRoutes.js    - Mock Stripe payment intents
```

---

## 6. Running the Application

Both the backend and frontend servers must be running simultaneously, each in its own terminal.

### 6.1 Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000` and will log `Connected to MongoDB` and `Server running on port 5000` once successfully started.

### 6.2 Start the Frontend Server
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:5173`. Open this URL in a browser to access the application.

---

## 7. API Documentation

All endpoints are prefixed with `/api`. Protected endpoints require an Authorization header in the format: `Bearer <token>`.

### 7.1 Authentication Routes — `/api/auth`
| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **POST** | `/register` | Sign up a new customer account | `{ name, email, password }` |
| **POST** | `/login` | Authenticate credentials and receive JWT | `{ email, password }` |

### 7.2 Product Routes — `/api/products`
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve all products (supports category queries) | Public |
| **GET** | `/:id` | Retrieve detailed product by ID | Public |
| **POST** | `/` | Create a new product item | Admin only |
| **PUT** | `/:id` | Update product details | Admin only |
| **DELETE** | `/:id` | Delete product from catalog | Admin only |

### 7.3 Category Routes — `/api/categories`
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve all categories | Public |
| **POST** | `/` | Add a new product category | Admin only |

### 7.4 Order Routes — `/api/orders`
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/` | Submit a new order | Customer |
| **GET** | `/my` | Retrieve orders for the logged-in customer | Customer |
| **GET** | `/` | Retrieve all orders across the platform | Admin only |
| **PATCH** | `/:id/status`| Update order status (Pending -> Processing -> Shipped -> Delivered -> Cancelled) | Admin only |
| **PATCH** | `/:id/cancel`| Cancel order and provide cancel reason | Customer / Admin |

---

## 8. Authentication & Authorization

1. **Password Hashing**: When a user registers, their password is encrypted using `bcryptjs` (10 rounds) before storage in MongoDB.
2. **Token Issuance**: On successful login, the backend generates a JWT token signed with `JWT_SECRET`, embedding the user's `id`, `name`, and `role`.
3. **Protected Middleware**: A custom middleware (`auth.js`) extracts and verifies the bearer token on incoming HTTP requests.
4. **Role Enforcement**: Certain routes are locked down using `req.user.role === 'admin'` assertions.

---

## 9. User Interface Flows

### 9.1 Authentication Views
* **Login/Registration Pages**: Styled forms with validation controls and interactive feedback alerts.

### 9.2 Customer Shopping Flow
* **Home Page**: Features hero banners, quick navigation grids, and sales listings.
* **Product Catalog**: Multi-column catalog with filter bars and responsive sizing.
* **Cart View**: Summary of items, price calculations, and address fields with secure card checks.

### 9.3 Administrative Dashboard
* **Statistics Panel**: Summary counts displaying revenue, active orders, and product counts.
* **Orders Control Board**: Transition statuses and review customer emails.
* **User Accounts**: Clean tabular list of users with action controls to delete profiles.

---

## 10. Testing

* **Manual UI Verification**: Comprehensive validation of logins, order submissions, status changes, and dashboard permissions through a web browser.
* **API Testing**: Checks on response headers, status codes, and authorization parameters.
* **Database Inspection**: Verification of records and fields using MongoDB Compass.

---

## 11. Known Issues & Future Enhancements

* **No Real-time notifications**: SMS/email updates using Twilio or Nodemailer on order changes are planned.
* **Mock Payment Gateways**: Future builds will integrate live Stripe Webhook callbacks.
* **Product Upload Support**: File uploads (Multer + AWS S3 / Cloudinary) will replace remote URL link settings.
