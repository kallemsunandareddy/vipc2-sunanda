# Ideation Phase
## Brainstorm & Idea Prioritization Template

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Step-1: Team Gathering, Collaboration and Select the Problem Statement
The goal is to build a reliable, secure e-commerce application (**Novamart**) utilizing the MERN stack.
* **Core Problem Statement:** Retailers and customers face challenges with disjointed, slow, and insecure e-commerce shopping systems. Customers need a fluid, fast catalog browsing experience with integrated cart and secure checkout. Admins need a centralized platform to manage the product catalog, analyze order statistics, and update shipment status.
* **Collaboration Focus:** Streamlining client-side rendering with Vite React, Express backend controllers, and a structured MongoDB schema representation.

---

### Step-2: Brainstorm, Idea Listing and Grouping

#### Group 1: Catalog & Search Experience
* **Idea A:** Live client-side product search. (High Priority)
* **Idea B:** Category-based filters (Groceries, Mobiles, Fashion, etc.). (High Priority)
* **Idea C:** Product review and ratings module. (Low Priority - Future)

#### Group 2: Cart & Payments
* **Idea D:** React Context-driven shopping cart state (`CartContext`). (High Priority)
* **Idea E:** Mock payment gateway integration replicating Stripe checkout behaviors. (High Priority)
* **Idea F:** Real Stripe payment webhook validation. (Medium Priority - Future)

#### Group 3: User Profiles & Security
* **Idea G:** JWT stateless authentication stored in `localStorage`. (High Priority)
* **Idea H:** Secure hashing of user credentials using `bcryptjs`. (High Priority)
* **Idea I:** Multi-factor authentication. (Low Priority)

#### Group 4: Administration & Analytics
* **Idea J:** Single-page Admin Dashboard for catalog updates. (High Priority)
* **Idea K:** Orders fulfillment queue with transition controls. (High Priority)
* **Idea L:** Graphical sales performance charts. (Medium Priority - Future)

---

### Step-3: Idea Prioritization

Using the Action Priority Matrix (Impact vs. Effort):

| Impact / Effort | Low Effort | High Effort |
| :--- | :--- | :--- |
| **High Impact** | **Quick Wins:**<br>- React Context Cart State<br>- Live search & categories<br>- Mock Stripe payment checkout | **Major Projects:**<br>- Role-based JWT authentication<br>- Admin orders fulfillment console |
| **Low Impact** | **Fill-ins:**<br>- Wishlist bookmarking<br>- Database seed script tools | **Thankless Tasks:**<br>- Multi-factor authentication<br>- Deep analytical charting libraries |
