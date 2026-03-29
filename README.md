# 🎟️ Ticket Reservation System

A full-stack Ticket Reservation and Management application with **JWT-based authentication** and **role-based access control (RBAC)**. Built with Spring Boot (backend) and Angular (frontend).

---

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Default Credentials](#default-credentials)
- [Role-Based Access](#role-based-access)
- [API Endpoints](#api-endpoints)
- [Database](#database)
- [Environment Configuration](#environment-configuration)

---

## 🛠️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Backend   | Java 21, Spring Boot 4.0.1          |
| Security  | Spring Security 6, JWT (jjwt 0.12.6)|
| Database  | H2 (file-based, persistent)         |
| ORM       | Spring Data JPA / Hibernate         |
| Frontend  | Angular 21 (standalone components)  |
| UI        | Angular Material, Custom CSS        |

---

## ✨ Features

- 🔐 **JWT Authentication** — stateless login with Bearer token
- 👥 **Role-Based Access Control** — ADMIN and USER roles
- 🎟️ **Ticket Management** — Create, Read, Update, Delete tickets
- 🔍 **Search & Filter** — by Title, Status, Priority, and ID
- 📄 **Pagination** — 5 tickets per page
- ↕️ **Sorting** — click column headers to sort ascending/descending
- 💾 **Persistent Storage** — H2 file-based database (data survives restarts)
- 🛡️ **Route Guards** — Angular guards protect routes by role

---

## 📁 Project Structure

```
FullStackFinalAssesment/
│
├── TicketReservationSystem/              # Spring Boot Backend
│   ├── data/                             # H2 database file (create this folder)
│   ├── src/main/java/.../
│   │   ├── config/
│   │   │   ├── SecurityConfig.java       # Route protection rules
│   │   │   ├── JwtUtil.java              # Token generation & validation
│   │   │   ├── JwtAuthFilter.java        # Per-request token filter
│   │   │   ├── DataSeeder.java           # Seeds default admin/user accounts
│   │   │   └── CrosConfig.java           # CORS configuration
│   │   ├── controller/
│   │   │   ├── AuthController.java       # /auth/login, /auth/register
│   │   │   └── TicketController.java     # /tickets CRUD endpoints
│   │   ├── entity/
│   │   │   ├── AppUser.java              # User entity (id, username, password, role)
│   │   │   └── Ticket.java              # Ticket entity
│   │   ├── dto/
│   │   │   ├── LoginRequest/Response.java
│   │   │   ├── RegisterRequest.java
│   │   │   └── TicketDTO.java
│   │   ├── repository/
│   │   │   ├── AppUserRepository.java
│   │   │   └── TicketRepository.java
│   │   └── service/
│   │       ├── UserDetailsServiceImpl.java
│   │       └── TicketServiceImp.java
│   └── src/main/resources/
│       └── application.properties
│
└── TicketReservationSystem_Frontend/     # Angular Frontend
    └── src/
        ├── app/
        │   ├── login/                    # Login page (public)
        │   ├── home/                     # Home page (auth required)
        │   ├── ticket/                   # Ticket list (auth required)
        │   └── ticketform/               # Create/Edit form (admin only)
        └── core/
            ├── services/
            │   ├── auth.service.ts       # Login, logout, token storage
            │   └── ticket.service.ts     # Ticket API calls
            ├── guards/
            │   ├── auth.guard.ts         # Redirects to /login if not logged in
            │   └── admin.guard.ts        # Redirects if not ADMIN
            └── interceptors/
                └── auth.interceptor.ts   # Auto-attaches Bearer token to requests
```

---

## ✅ Prerequisites

Make sure the following are installed:

| Tool       | Version   | Download |
|------------|-----------|----------|
| Java JDK   | 21+       | https://adoptium.net |
| Maven      | 3.9+      | https://maven.apache.org |
| Node.js    | 18+       | https://nodejs.org |
| Angular CLI| 21+       | `npm install -g @angular/cli` |

---

## 🚀 Getting Started

### Backend Setup

**1. Create the database folder** (one-time setup):

```bash
cd TicketReservationSystem
mkdir data
```

**2. Run the backend:**

```bash
# Using Maven wrapper (recommended)
./mvnw spring-boot:run

# Or on Windows
mvnw.cmd spring-boot:run
```

The backend starts on **http://localhost:8080**

On first startup, two default users are automatically created:

```
✅  ADMIN ready  →  username: admin  /  password: admin123
✅  USER  ready  →  username: user   /  password: user123
```

---

### Frontend Setup

**1. Install dependencies:**

```bash
cd TicketReservationSystem_Frontend
npm install
```

**2. Start the dev server:**

```bash
ng serve
```

The frontend starts on **http://localhost:4200**

---

## 🔑 Default Credentials

| Role  | Username | Password  | Permissions                        |
|-------|----------|-----------|------------------------------------|
| ADMIN | `admin`  | `admin123`| View + Create + Edit + Delete      |
| USER  | `user`   | `user123` | View only (read-only access)       |

---

## 🛡️ Role-Based Access

### Backend (Spring Security)

| HTTP Method | Endpoint         | ADMIN | USER |
|-------------|-----------------|-------|------|
| POST        | `/auth/login`   | ✅    | ✅   |
| POST        | `/auth/register`| ✅    | ✅   |
| GET         | `/tickets/**`   | ✅    | ✅   |
| POST        | `/tickets`      | ✅    | ❌   |
| PUT         | `/tickets/{id}` | ✅    | ❌   |
| DELETE      | `/tickets/{id}` | ✅    | ❌   |

### Frontend (Angular Route Guards)

| Route               | Guard       | Who can access    |
|--------------------|-------------|-------------------|
| `/login`           | None        | Everyone (public) |
| `/`                | `authGuard` | Logged-in users   |
| `/ticket`          | `authGuard` | Logged-in users   |
| `/ticket/create`   | `adminGuard`| ADMIN only        |
| `/ticket/edit/:id` | `adminGuard`| ADMIN only        |

### UI Rendering

- **Create Ticket** button — hidden for USER role
- **Edit / Delete** buttons — hidden for USER role
- **Home page** Create Ticket card — hidden for USER role
- **Nav bar** — shows username, role badge, and Logout button

---

## 📡 API Endpoints

### Auth

```
POST /auth/login          Body: { username, password }
                          Returns: { token, role, username }

POST /auth/register       Body: { username, password, role }
                          Returns: { message, role }
```

### Tickets (all require Bearer token)

```
GET    /tickets                    Get all tickets
GET    /tickets/{id}               Get ticket by ID
POST   /tickets                    Create ticket       [ADMIN only]
PUT    /tickets/{id}               Update ticket       [ADMIN only]
DELETE /tickets/{id}               Delete ticket       [ADMIN only]
GET    /tickets/status?status=     Filter by status
GET    /tickets/priority?priority= Filter by priority
GET    /tickets/title?title=       Wildcard title search
```

---

## 🗄️ Database

The project uses **H2 in file mode** — data is saved to disk and persists across restarts.

**Database file location:**
```
TicketReservationSystem/data/ticketdb.mv.db
```

**Access the H2 web console** (while backend is running):

```
URL:      http://localhost:8080/h2-console
JDBC URL: jdbc:h2:file:./data/ticketdb
Username: Ranjith
Password: Ranjith@123
```

---

## ⚙️ Environment Configuration

### Backend — `application.properties`

```properties
spring.datasource.url=jdbc:h2:file:./data/ticketdb
spring.datasource.username=Ranjith
spring.datasource.password=Ranjith@123

jwt.secret=TicketSystem$SecretKey#2025!AbcXyz@987654321PqrStu
jwt.expiration=86400000    # 24 hours in milliseconds
```

### Frontend — `src/environment/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl:  'http://localhost:8080/tickets',
  baseUrl: 'http://localhost:8080'
};
```

> ⚠️ Change `jwt.secret` to a strong random value before deploying to production.

---

## 🔄 How JWT Auth Works

```
1. User submits username + password → POST /auth/login
2. Backend validates credentials, returns JWT token + role
3. Angular stores token in localStorage
4. Every subsequent HTTP request includes: Authorization: Bearer <token>
5. Backend JwtAuthFilter validates the token on each request
6. Spring Security grants access based on the role in the token
7. Logout clears localStorage and redirects to /login
```

---

## 👤 Author

Ranjith — Full Stack Final Assessment
