# Requirement Analysis
## Data Flow Diagram & User Stories

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Data Flow Diagram (DFD) — Level 0

Below is the DFD Level 0 detailing how information flows between actors (Customer, Admin) and the Novamart system.

```mermaid
graph TD
    %% Actors
    Customer[Customer]
    Admin[Admin]
    
    %% System Boundary
    subgraph Novamart System
        AppLogic[Novamart Application Server]
        Database[(MongoDB Database)]
    end

    %% Customer Flow
    Customer -- "1. Registers / Logins" --> AppLogic
    Customer -- "2. Submits Order & Shipping Info" --> AppLogic
    AppLogic -- "3. Validates Credentials & JWT Token" --> Customer
    AppLogic -- "4. Returns Order Details & Status" --> Customer
    
    %% Admin Flow
    Admin -- "5. Logs in as Admin" --> AppLogic
    Admin -- "6. Requests Statistics & User List" --> AppLogic
    Admin -- "7. Updates Order Status" --> AppLogic
    AppLogic -- "8. Returns System Stats & User Data" --> Admin
    
    %% Internal Flow
    AppLogic -- "Read / Write User, Product, Order data" --> Database
    Database -- "Return Data Queries" --> AppLogic
```

---

### User Stories

| User Type | Functional Requirement (Epic) | User Story Number | User Story / Task | Acceptance Criteria | Priority | Release |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Customer** | Registration | **USN-1** | As a customer, I can register by entering my name, email, and password. | Password must be hashed. Can login immediately after sign up. | High | Sprint-1 |
| **Customer** | Authentication | **USN-2** | As a customer, I can log in with my email and password to receive a JWT. | The token is stored in localStorage and session persists. | High | Sprint-1 |
| **Customer** | Browse Products | **USN-3** | As a customer, I can search products by name and filter by category. | Live update of product grid based on keyword or category tab. | High | Sprint-1 |
| **Customer** | Shopping Cart | **USN-4** | As a customer, I can add/remove products and modify quantities in the cart. | Navbar cart counter updates instantly. Totals calculate correctly. | High | Sprint-1 |
| **Customer** | Checkout & Order | **USN-5** | As a customer, I can check out my cart by submitting my shipping address. | Creates a pending order in the database and clears the cart. | High | Sprint-1 |
| **Admin** | Sales Metrics | **USN-6** | As an admin, I can view summary cards showing sales totals and active orders. | Cards appear on Admin Dashboard upon successful admin login. | High | Sprint-2 |
| **Admin** | Order Management | **USN-7** | As an admin, I can update the status of customer orders to Shipped or Delivered. | Updates database state; change is instantly visible to customers. | High | Sprint-2 |
| **Admin** | User Moderation | **USN-8** | As an admin, I can view the registered users list and delete inactive profiles. | Removed users are deleted from DB and cannot log in again. | Medium | Sprint-2 |
