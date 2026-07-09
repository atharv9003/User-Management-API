# ⚡ TaskFlow — Full-Stack REST API with RBAC

> A production-style full-stack application built for a Backend Developer Internship assignment.
> Demonstrates JWT authentication, Role-Based Access Control, Task CRUD, Swagger docs, and a React frontend.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.19-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

---

## 📁 Project Structure

```
assignment/
├── backend/                    # Node.js + Express REST API
│   ├── server.js               # Entry point — Express bootstrap
│   └── src/
│       ├── config/
│       │   ├── db.js           # MongoDB connection
│       │   └── swagger.js      # OpenAPI 3.0 config
│       ├── controllers/        # HTTP handlers (thin layer)
│       │   ├── authController.js
│       │   ├── taskController.js
│       │   └── userController.js
│       ├── middleware/
│       │   ├── auth.js         # JWT verification
│       │   ├── authorize.js    # RBAC role checker
│       │   └── errorHandler.js # Centralized error handler
│       ├── models/
│       │   ├── User.js         # Mongoose user schema
│       │   └── Task.js         # Mongoose task schema
│       ├── routes/
│       │   ├── index.js        # Route aggregator
│       │   ├── authRoutes.js
│       │   ├── taskRoutes.js
│       │   └── userRoutes.js
│       ├── services/           # Business logic layer
│       │   ├── authService.js
│       │   └── taskService.js
│       ├── utils/
│       │   ├── ApiError.js     # Custom error class
│       │   ├── ApiResponse.js  # Standardized response wrapper
│       │   └── logger.js       # Winston logger
│       └── validators/
│           ├── authValidators.js
│           └── taskValidators.js
│
├── frontend/                   # React + Vite SPA
│   └── src/
│       ├── components/
│       │   ├── common/         # Navbar, Spinner, ProtectedRoute
│       │   └── tasks/          # TaskCard, TaskForm, TaskList
│       ├── context/
│       │   └── AuthContext.jsx # Global auth state
│       ├── hooks/
│       │   ├── useAuth.js
│       │   └── useTasks.js
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── DashboardPage.jsx
│       ├── services/
│       │   ├── api.js          # Axios instance + interceptors
│       │   ├── authService.js
│       │   └── taskService.js
│       ├── App.jsx             # Router + providers
│       └── index.css           # Global design system
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | ≥ 18.0.0 |
| npm | ≥ 9.0.0 |
| MongoDB | Local or [Atlas](https://www.mongodb.com/atlas) |

### 1. Clone & Navigate

```bash
cd e:/web/assignment
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy and configure your environment:
```bash
# Already created — edit if needed:
# .env
```

**Required `.env` values:**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev        # Development (nodemon auto-restart)
# or
npm start          # Production
```

Backend runs on → **http://localhost:5000**
Swagger UI → **http://localhost:5000/api/v1/docs**

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on → **http://localhost:5173**

---

## 🔑 API Endpoints

### Auth  `/api/v1/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/register` | Public | Register new user |
| `POST` | `/login` | Public | Login, returns JWT |
| `GET` | `/me` | 🔒 JWT | Get own profile |

### Tasks  `/api/v1/tasks`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/` | 🔒 JWT | Create task |
| `GET` | `/` | 🔒 JWT | List tasks (own; admin: all) |
| `GET` | `/:id` | 🔒 JWT | Get single task |
| `PUT` | `/:id` | 🔒 JWT | Update task |
| `DELETE` | `/:id` | 🔒 JWT | Delete task |

Query params: `?page=1&limit=10&status=pending`

### Users  `/api/v1/users`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/` | 👑 Admin | List all users |
| `POST` | `/` | 👑 Admin | Create a new user |
| `PUT` | `/:id` | 👑 Admin | Update a user |
| `DELETE` | `/:id` | 👑 Admin | Delete a user |

---

## 🔐 Authentication Flow

```
1. POST /api/v1/auth/register  → returns { token, user }
2. Store token in localStorage
3. All subsequent requests: Authorization: Bearer <token>
4. Token verified in auth.js middleware → req.user set
5. RBAC checked in authorize.js middleware
```

---

## 🛡️ Security Measures

| Measure | Implementation |
|---|---|
| Password hashing | `bcryptjs` with 12 salt rounds |
| JWT auth | `jsonwebtoken` — stateless, 7-day expiry |
| Input validation | `express-validator` on all write endpoints |
| NoSQL injection | `express-mongo-sanitize` strips `$` operators |
| HTTP headers | `helmet` sets 14 security headers |
| CORS | Restricted to `CLIENT_URL` only |
| Rate limiting | 100 req / 15 min per IP on `/api/*` |
| Payload size | 10 KB request body limit |
| Error messages | Deliberately vague auth errors (no field enumeration) |

---

## 📋 Environment Variables

```env
# ── Server ──────────────────────────────────
PORT=5000
NODE_ENV=development          # or production

# ── Database ─────────────────────────────────
MONGO_URI=mongodb://localhost:27017/taskflow

# ── JWT ──────────────────────────────────────
JWT_SECRET=change_me_to_a_long_random_string_in_production
JWT_EXPIRES_IN=7d

# ── CORS ─────────────────────────────────────
CLIENT_URL=http://localhost:5173

# ── Rate Limiting ────────────────────────────
RATE_LIMIT_WINDOW_MS=900000   # 15 minutes in ms
RATE_LIMIT_MAX=100
```

> ⚠️ **Never commit `.env` to version control.**

---

## 📚 API Documentation

Interactive Swagger UI is available at:
```
http://localhost:5000/api/v1/docs
```

Raw OpenAPI JSON spec:
```
http://localhost:5000/api/v1/docs.json
```

Import the JSON URL into **Postman** for a full collection.

---

## 🌱 Scalability Roadmap

### Microservices Migration Path

The current monolith can be decomposed into:

```
API Gateway (Kong / Nginx)
    ├── auth-service      (Node.js + Redis sessions)
    ├── task-service      (Node.js + MongoDB)
    └── notification-service (Node.js + RabbitMQ)
```

**Steps:**
1. Extract each `service/` file into its own Express app
2. Deploy behind an API Gateway
3. Replace direct function calls with HTTP/gRPC calls between services
4. Use a shared JWT secret or an OAuth2 server (Keycloak)

### Redis Caching

```
Cache: GET /api/v1/tasks?userId=xxx  → Redis key: tasks:userId:page
Invalidate: on POST/PUT/DELETE task
TTL: 60 seconds
```

Implementation with `ioredis`:
```js
// middleware/cache.js
const cache = async (req, res, next) => {
  const key = `tasks:${req.user.id}:${req.query.page}`;
  const cached = await redis.get(key);
  if (cached) return res.json(JSON.parse(cached));
  // Attach helper to set cache after response
  res.setCache = (data) => redis.setex(key, 60, JSON.stringify(data));
  next();
};
```

### Logging Strategy

```
Development : Winston console (colorized)
Production  : Winston JSON → stdout → Datadog / ELK Stack
              - Error logs  → PagerDuty alerts
              - Access logs → S3 archival
```

### Horizontal Scaling

| Component | Strategy |
|---|---|
| Express | Stateless JWT → scale behind AWS ALB / Nginx |
| MongoDB | Atlas M10+ with replica sets + read preference |
| Sessions | None (JWT is stateless — no sticky sessions needed) |
| Files | Upload to S3 — never local disk |
| Config | Kubernetes ConfigMaps / AWS Parameter Store |

---

## 🧪 Manual Testing Sequence

```bash
# 1. Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@test.com","password":"SecurePass1"}'

# 2. Login → copy token
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@test.com","password":"SecurePass1"}'

# 3. Create task (replace TOKEN)
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first task","description":"Testing!","status":"pending"}'

# 4. List tasks
curl http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer TOKEN"
```

---

## 🏗️ Architecture Decisions

| Decision | Rationale |
|---|---|
| Controller → Service → Model | Separation of concerns; services are independently testable |
| Centralized error handler | Single `errorHandler.js` vs scattered `res.status(500)` |
| `ApiError` class | Distinguishes operational vs programming errors |
| `ApiResponse` wrapper | Consistent `{ success, message, data }` shape across all endpoints |
| JWT stateless auth | No server-side session store = horizontal scaling for free |
| RBAC middleware factory | `authorize('admin')` is reusable across any route |
| Compound DB index | `{ userId: 1, createdAt: -1 }` enables paginated user-scoped queries without collection scans |

---

## 👤 Default Test Accounts

After starting, register via the UI or API. To create an **admin** account, register normally then update the role directly in MongoDB:

```js
// MongoDB shell / Compass
db.users.updateOne({ email: "admin@test.com" }, { $set: { role: "admin" } })
```

---

*Built with ❤️ as a Backend Developer Internship Assignment*
