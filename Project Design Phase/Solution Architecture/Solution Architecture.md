# Project Design Phase
## Solution Architecture

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Solution Architecture Diagram

The diagram below details the end-to-end architecture, showing the user roles, application layers, infrastructure boundaries, database schemas, and external APIs.

```mermaid
graph TD
    %% Users
    Customer[Customer / Web Visitor]
    Admin[Store Administrator]

    %% Web UI
    subgraph Frontend Tier (Client Side Browser)
        UI[React.js Single Page Application]
        AuthContext[Auth Context & LocalStorage]
        CartContext[Cart State Manager]
    end

    %% Web Server
    subgraph Backend Tier (Express on Node.js Server)
        API[Express REST API Endpoints]
        AuthMiddleware[JWT Verification Middleware]
        Controllers[API Controllers]
    end

    %% Storage
    subgraph Database Tier (Persistent Data)
        UsersColl[(MongoDB Users Collection)]
        ProductsColl[(MongoDB Products Collection)]
        CategoriesColl[(MongoDB Categories Collection)]
        OrdersColl[(MongoDB Orders Collection)]
    end

    %% External
    subgraph Third-Party API Integration
        StripeMock[Stripe Mock API Checkout]
    end

    %% Direct Flows
    Customer -->|Interacts| UI
    Admin -->|Interacts| UI

    UI -->|API Requests + JWT Header| API
    API --> AuthMiddleware
    AuthMiddleware --> Controllers
    
    Controllers <--> UsersColl
    Controllers <--> ProductsColl
    Controllers <--> CategoriesColl
    Controllers <--> OrdersColl
    Controllers --> StripeMock
```

---

### Architecture Components

1. **Presentation Layer (Frontend)**:
   - **React.js & Vite**: Renders a highly interactive, fast client view.
   - **AuthContext**: Decodes the JWT payload to read roles (`user` or `admin`) and conditionally render views.
   - **CartContext**: Manages active item selections dynamically.

2. **Application Layer (Backend)**:
   - **Express.js API Router**: Defines endpoints for authentication, order logging, and catalog management.
   - **JWT Auth Middleware**: Intercepts requests to check authentication headers.
   - **Route Controllers**: Validates inputs, coordinates database mutations, and communicates with mock APIs.

3. **Data Layer (MongoDB)**:
   - **Mongoose ODM**: Maps schemas cleanly, enforcing referential structures.
   - **Collections**: Separates user credentials, inventory items, category metrics, and order history.
