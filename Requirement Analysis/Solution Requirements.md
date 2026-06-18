# Requirement Analysis
## Solution Requirements (Functional & Non-functional)

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Functional Requirements (FR)

| FR No. | Functional Requirement (Epic) | Sub Requirement (Story / Sub-Task) |
| :--- | :--- | :--- |
| **FR-1** | User Authentication | - Customers and admins can register with standard credential details.<br>- Passwords must be encrypted using `bcryptjs` before DB save.<br>- Session is managed via stateless JWT bearer tokens. |
| **FR-2** | Product Catalog | - Display product grid divided by categories (Mobiles, Electronics, Fashion, etc.).<br>- Users can perform live string searches on product titles.<br>- Seed default database items automatically on system startup. |
| **FR-3** | Cart Management | - Add, remove, increment, and decrement items in a global state manager (`CartContext`).<br>- Show total price and cart count indicator in the navigation header. |
| **FR-4** | Checkout & Order Log | - Fill checkout shipping address and choose mock payment method.<br>- Create order record linking items list, total, email, and userId.<br>- Set initial order status to `Pending`. |
| **FR-5** | Order Management (Admin) | - Display list of all customer orders in the system.<br>- Dropdown selector to change order status (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`). |
| **FR-6** | User Account Admin | - Admin can view a complete list of registered accounts.<br>- Admin can delete any user account from the system database. |

---

### Non-functional Requirements (NFR)

| NFR No. | Non-Functional Requirement | Description & Technical Implementation |
| :--- | :--- | :--- |
| **NFR-1** | **Usability** | The interface is fully responsive across mobile, tablet, and desktop viewports, using flexbox layouts and clean margins. |
| **NFR-2** | **Security** | - Secure cryptographic password hashes using salt rounds.<br>- Stateless authorization check via JWT on REST endpoints.<br>- CORS configuration restricts server request origins. |
| **NFR-3** | **Reliability** | The Express server catches database connection and query errors, preventing application crashes. |
| **NFR-4** | **Performance** | Bundling and serving the React app using Vite guarantees extremely fast initial page load speeds and microsecond client-side route transitions. |
| **NFR-5** | **Availability** | Local development handles 100% server uptime via automated nodemon monitoring, with standard configurations ready for cloud engines (Render, Railway). |
| **NFR-6** | **Scalability** | Relational references via Mongoose ObjectIds connect collection boundaries (e.g. `Order.userId` -> `User`), enabling future data growth. |
