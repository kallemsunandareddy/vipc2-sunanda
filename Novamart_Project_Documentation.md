# Novamart — Project Documentation
## A MERN Stack Web Application for E-Commerce and Order Management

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
Novamart is a web-based e-commerce application that allows customers to browse items by category, add products to a shopping cart, submit orders using a secure mockup payment workflow, and track their orders. The system connects two types of users:
1. **Customers (Users)**: Browse products, manage a wishlist, add products to the cart, complete checkouts, and review/cancel orders from their profile.
2. **Administrators (Admins)**: Manage product inventories, review user accounts, track sales statistics, and manage order statuses (e.g. mark as Shipped, Delivered, or Cancelled).

The goal of the project is to create a sleek, responsive, and secure shopping experience utilizing modern MERN stack architecture.

### 2.2 Key Features

#### User Registration & Profile Management
* Secure sign-up/login using email and password, with passwords hashed using `bcrypt` before database storage.
* Session persistence using JSON Web Tokens (JWT) stored in the browser's local storage.
* User profile page displaying order history, status details, and option to cancel active orders.

#### Product Catalog & Categories
* Dynamic product lists with search and category filtering (Mobiles, Electronics, Fashion, Sports Equipments, Groceries).
* Visual product cards featuring name, description, price, category, and images.

#### Shopping Cart & Checkout
* Interactive shopping cart allowing users to increment/decrement quantities and remove items.
* Checkout form collecting shipping address and simulating secure payment gateway integration via Stripe.

#### Admin Control Panel
* Analytics dashboard displaying summary stats (Total Sales, Total Orders, Active Users, and Product Counts).
* Direct order management panel with options to transition order status (Pending, Processing, Shipped, Delivered, Cancelled) and view customer emails.
* User account management list to view and delete registered accounts.

#### Role-Based Access Controls
* Route guards and API endpoints protected by JWT role checking (verifying whether a user is an `admin` or a generic `user`).

---

## 3. Architecture

The application follows the MERN stack architecture (MongoDB, Express.js, React, Node.js) in a client-server model.

```
       +---------------------------------------------+
       |               React Frontend                |
       |  (UI components, state-driven navigation)   |
       +----------------------+----------------------+
                              | HTTP / REST API
                              | (Axios + JWT Bearer)
                              v
       +----------------------+----------------------+
       |            Express & Node Backend           |
       |  (Routes, Auth Middleware, Controllers)    |
       +----------------------+----------------------+
                              | Mongoose ORM
                              v
       +----------------------+----------------------+
       |               MongoDB Database              |
       |      (Users, Products, Categories, Orders)  |
       +---------------------------------------------+
```

### 3.1 Frontend Architecture (React)
The frontend is built using React with Vite as the build tool.
* **Navigation & Pages**: Handled dynamically using app state (conditional rendering of Home, Products, Cart, Login, Register, Profile, and AdminDashboard pages).
* **State Management**: React's built-in `useState` and `useEffect` hooks manage local state. Global shopping cart functionality is managed using React Context API (`CartContext`).
* **API Communication**: The frontend interacts with backend endpoints via `fetch`/`axios`, sending the JWT token in the `Authorization: Bearer <token>` header for authenticated requests.
* **Styling**: Utilizes styled vanilla CSS, custom flexbox layouts, Google Fonts (Inter/Outfit), and premium gradients.
* **Session Persistence**: Token and basic user info are persisted in `localStorage` to retain authentication on page refresh.

### 3.2 Backend Architecture (Node.js + Express.js)
The backend exposes a modular RESTful API built with Express.js.
* **Models Layer**: Mongoose schemas define the structure of data stored in MongoDB.
* **Middleware Layer**: Custom authorization middleware (`auth.js`) intercepts request headers to verify the JWT signature and inject the user context (`req.user`).
* **Routes Layer**: Modular route managers handle user registration, category actions, product updates, order operations, and payment mockups.
* **Security**: Passwords hashed using `bcryptjs` with 10 salt rounds. Sensitive administrative operations require `admin` permissions verification.

### 3.3 Database Schema (MongoDB)
Data is organized across 4 main collections under the database `novamart`:

| Collection | Key Fields | Purpose |
| :--- | :--- | :--- |
| **users** | `name`, `email`, `password`, `role`, `wishlist` | Stores user profiles, credentials, and favorite products list. |
| **products** | `name`, `description`, `price`, `category`, `imageUrl` | Contains the inventory of products available for purchase. |
| **categories** | `name`, `image` | Maps available catalog categories and header graphics. |
| **orders** | `userId`, `customerEmail`, `items`, `totalAmount`, `status`, `paymentMethod`, `shippingAddress` | Logs transactions, purchased items, shipping locations, and fulfillment states. |

---

## 4. Setup Instructions

### 4.1 Prerequisites
* **Node.js** (v18 or later) and npm
* **MongoDB** (Local instance or MongoDB Atlas URI)
* **Git** (for cloning the repository)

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

Both servers must run concurrently:

### 6.1 Start the Backend Server
```bash
cd backend
npm run dev # runs nodemon index.js
```
The backend server runs on `http://localhost:5000` and outputs `Connected to MongoDB` and `Server running on port 5000`.

### 6.2 Start the Frontend Server
```bash
cd frontend
npm run dev # runs vite
```
The frontend application runs on Vite's default dev port: `http://localhost:5173`.

---

## 7. API Documentation

All API endpoints are prefixed with `/api`. Protected routes require the header `Authorization: Bearer <JWT_Token>`.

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

1. **Password Encryption**: When registering, passwords undergo a hashing process via `bcryptjs` with 10 salt rounds before database insertion.
2. **Token Issuance**: Upon successful login, the server responds with a signed JSON Web Token (JWT) encapsulating the user's `id`, `name`, and `role`.
3. **Protected Middleware**: The `auth.js` middleware intercepts protected routes, decodes the token, and verifies authorization:
   ```javascript
   const auth = (req, res, next) => {
     const token = req.header('Authorization')?.replace('Bearer ', '');
     if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
     try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET);
       req.user = decoded;
       next();
     } catch (err) {
       res.status(401).json({ msg: 'Token is not valid' });
     }
   };
   ```
4. **Role Check**: Administrative operations verify `req.user.role === 'admin'`.

---

## 9. User Interface Flows

### 9.1 Authentication Views
* **Login/Registration Pages**: Styled forms with inputs for user name, email, password, and instant feedback alerts.

### 9.2 Customer Shopping Flow
* **Home Page**: Interactive Hero banner, category grid with high-resolution images, and quick links to shop.
* **Product Catalog**: Multi-column responsive layout, live search bar, and filter buttons per category.
* **Cart View**: Summary of items, price calculation, item removal, and a checkout form for shipping info.
* **Profile / Order Status**: A page displaying the current customer's order history, tracking statuses, and order cancelation buttons.

### 9.3 Administrative Panel
* **Dashboard Stats**: Highlights sales performance (Total sales currency, active user accounts, and order statistics).
* **Order Fulfilment Grid**: Tables listing all orders, shipping details, and dropdown menus for changing status.
* **User Management**: Table list of all registered users with action buttons to remove inactive accounts.

---

## 10. Testing

### 10.1 Manual Functional Testing
* **Authentication**: Confirming correct logins and checking that standard users are blocked from `/adminDashboard`.
* **State Management**: Verifying that adding items to the cart updates headers and counts dynamically.
* **Database Logs**: Inspected collections via MongoDB Compass to ensure proper relations (e.g. `orders.userId` references `users._id`).

### 10.2 Tools Used
* **Browser Developer Tools**: Used to debug frontend HTTP requests and inspect the state of `localStorage`.
* **MongoDB Compass**: Used to query and verify documents in the database.

---

## 11. Known Issues & Future Enhancements

* **No Real-Time Notifications**: Customers must check their profiles to view order status changes. Real-time updates via WebSockets (`socket.io`) or email confirmations (`nodemailer`) are planned.
* **Mock Payment Flow**: Payments currently bypass live credit card verification. Integrating Stripe Webhooks will improve financial transactions.
* **Upload Support**: Images for new products are currently linked via external URLs. Implementing file uploads (Multer + AWS S3 / Cloudinary) will be introduced in future builds.
