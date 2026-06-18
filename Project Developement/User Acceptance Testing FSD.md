# Project Development Phase
## User Acceptance Testing (UAT) Documentation

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Project Overview
* **Project Name:** Novamart  
* **Project Description:** MERN Stack E-Commerce web application featuring a user catalog shopping experience and a direct administrative order fulfillment dashboard.
* **Project Version:** v1.0.0  
* **Testing Period:** 15 June 2026 to 18 June 2026  
* **Testing Scope:**
  - Customer Registration & JWT authentication.
  - Catalog category selection, live search, and wishlist.
  - Adding/removing items from cart, and checkout address validations.
  - Admin analytical stats, order fulfillment queue changes, and account deletion.

---

### Testing Environment
* **URL/Location:** `http://localhost:5173` (Frontend) & `http://localhost:5000` (Backend API)
* **Credentials (Seeded Admin Account):**
  - **Email:** `admin@novamart.com`
  - **Password:** `admin123`

---

### Test Cases (UAT Log)

| Test Case ID | Test Scenario | Test Steps | Expected Result | Actual Result | Pass/Fail |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-001** | User Registration | 1. Go to register page.<br>2. Fill in details.<br>3. Click Submit. | A new user is created in MongoDB with a hashed password. | New user created successfully in DB; password hashed. | **Pass** |
| **TC-002** | User Login & Authentication | 1. Go to login page.<br>2. Enter credentials.<br>3. Click Submit. | Received JWT token; page redirects to product catalog. | Token received and stored in localStorage; redirected. | **Pass** |
| **TC-003** | Catalog Live Search | 1. Go to catalog.<br>2. Type "Sony" in search bar. | Catalog updates instantly, showing only "Sony WH-1000XM5". | Matches updated immediately as letters were typed. | **Pass** |
| **TC-004** | Cart Calculations | 1. Add item ($348) to cart.<br>2. Increment quantity to 2.<br>3. Open cart view. | Total shows $696. Cart counter in Navbar shows 2. | Calculated correctly and Navbar showed correct badge count. | **Pass** |
| **TC-005** | Order Placement | 1. Open cart.<br>2. Enter shipping address.<br>3. Click Checkout. | Cart is cleared; pending order is registered under user ID. | Order recorded in MongoDB; cart cleared successfully. | **Pass** |
| **TC-006** | Admin View Block | 1. Log in as regular customer.<br>2. Try to view admin dashboard page. | User is blocked/redirected away from admin view. | Prevented user from entering and redirected to home page. | **Pass** |
| **TC-007** | Order Status Transition | 1. Log in as Admin.<br>2. Go to orders.<br>3. Set status to Shipped. | Order status in database updates to "Shipped". | DB document updated; change is visible in client profile. | **Pass** |

---

### Bug Tracking Log

| Bug ID | Bug Description | Steps to Reproduce | Severity | Status | Additional Feedback |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BG-001** | Empty address field checkout allowed. | 1. Go to cart page.<br>2. Leave address input blank.<br>3. Click checkout. | Medium | **Closed** | Added client-side validator check blocking empty input submission. |
| **BG-002** | JWT signature verification crash. | 1. Modify JWT token in local storage.<br>2. Make route call. | High | **Closed** | Updated backend middleware to safely catch invalid tokens with 401. |

---

### Sign-off
* **Tester Name:** Kallem Sunanda  
* **Date of Test Completion:** 18 June 2026  
* **Signature:** *Kallem Sunanda*  
