# Project Design Phase-II
## Technology Stack (Architecture & Stack)

* **Date:** 18 June 2026  
* **Team ID:** N/A (Individual Development)  
* **Project Name:** Novamart  
* **Developer:** Kallem Sunanda  

---

### Technical Architecture Diagram

The technical architecture diagram below showcases the three-tier MERN stack layout for Novamart, dividing the local and external API structures.

```mermaid
graph TD
    subgraph Client Tier (Local Web Browser)
        UI[React.js Web App]
        CartState[Cart Context State]
        SessionStore[Browser LocalStorage]
    end

    subgraph Application Tier (Local Node / Express Server)
        API[Express.js Router]
        AuthMW[JWT Auth Middleware]
        Controllers[Backend Route Controllers]
    end

    subgraph Database Tier (Data Persistence)
        MDB[(MongoDB Local Database)]
    end

    subgraph External Interfaces (Cloud Integration)
        StripeMock[Mock Stripe API]
    end

    %% Client and Server Connections
    UI <-->|HTTP REST API + JWT Token| API
    UI <--> CartState
    UI <--> SessionStore

    %% Server Internal connections
    API --> AuthMW
    AuthMW --> Controllers
    Controllers <-->|Mongoose Schemas| MDB
    Controllers <-->|Mock payment validations| StripeMock
```

---

### Table-1: Components & Technologies

| S.No | Component | Description | Technology |
| :--- | :--- | :--- | :--- |
| **1** | **User Interface** | Single-page web interface containing responsive layouts, hover cards, interactive forms. | HTML5, CSS3, JavaScript (ES6+), React.js (Vite build system) |
| **2** | **Application Logic** | RESTful server API managing user registrations, cart verification, checkout pipelines, and dashboard states. | Node.js, Express.js |
| **3** | **Database** | Database storage containing structured document mappings. | MongoDB (local instance port `27017`) / Mongoose ORM |
| **4** | **File Storage** | Storage for product images and assets. | Local assets / Remote URL image links (Unsplash, Flipkart CDN) |
| **5** | **External API** | Credit card processing simulation. | Stripe API Mockup |
| **6** | **Infrastructure** | Server runtime and packaging configuration. | Node.js runtime environment |

---

### Table-2: Application Characteristics

| S.No | Characteristics | Description | Technology Used |
| :--- | :--- | :--- | :--- |
| **1** | **Open-Source Frameworks** | Utilizes open-source libraries for React rendering, DB drivers, and middleware hooks. | Express.js, React.js |
| **2** | **Security Implementations** | - Hashing of customer passwords before persistence.<br>- JWT digital signatures for restricted controller actions. | `bcryptjs`, `jsonwebtoken` (JWT) |
| **3** | **Scalable Architecture** | Tier separation keeps client views, route controllers, and DB persistence isolated. | 3-Tier Layered Architecture |
| **4** | **Availability** | Server keeps listening on port `5000` with automated crash recovery. | Nodemon dev-monitoring |
| **5** | **Performance** | Fast bundles compiled by Vite ensure high execution speeds on any browser. | Vite builder |
