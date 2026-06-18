# Project Design Phase
## Problem – Solution Fit Template

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Problem-Solution Fit Canvas

```
+---------------------------------------------------------------------------------------+
|                                1. CUSTOMER STATE & BEHAVIOR                           |
| - Target Group: General online shoppers and e-commerce platform administrators.       |
| - Existing Behavior: Browsing items, adding products, and typing shipping addresses.  |
+---------------------------------------------------------------------------------------+
|                                      2. PROBLEM                                       |
| - Annoyances: Cart items disappearing upon reloading, tedious logins.                 |
| - Costly Problems: Incorrect order tracking status, delayed shipments, and inventory  |
|   misalignments for administrators.                                                   |
+---------------------------------------------------------------------------------------+
|                                      3. BEHAVIOR                                      |
| - Triggers: Flash sales, discount items, search matching.                             |
| - Channels: Responsive web app interface running on Vite React.                      |
+---------------------------------------------------------------------------------------+
|                                      4. SOLUTION                                      |
| - Touch-points: Catalog landing grids, Cart overlay drawer, User Order history,       |
|   Admin analytical graphs and user administration lists.                             |
| - Trust Building: Clear password encryption validation (`bcryptjs`), and secure JWT   |
|   verification checks on the Express API backend.                                     |
+---------------------------------------------------------------------------------------+
```

---

### Canvas Details

#### 1. Customer State & Behavior
* **Target Audience:** Everyday consumers looking for a fast, responsive, and seamless shopping experience.
* **Existing Behavior:** Browsing through various sites, adding items to carts, filling out details, and checking order histories.

#### 2. The Problems Addressed
* **Annoyances:** Session losses that clear the cart, lack of instant verification feedback, and sluggish catalog loading.
* **Critical Issues:** Admin inventory mismanagement, lack of fulfillment status updates, and lack of customer profile security.

#### 3. Behaviors & Triggers
* **Triggers:** Product availability notifications, clear category breakdowns, and dynamic price summaries.
* **Channels:** Vite-driven React front-end, making transactions immediate and smooth.

#### 4. The Solution Architecture
* **Touch-points:** Seamless UI navigation, Cart context hooks keeping state persistent, and single-click checkout.
* **Trust Building:** Fully hashed passwords and JWT route guards ensure user data is protected at all times.
