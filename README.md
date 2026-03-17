# APEX Backend API

Node.js + Express REST API for the APEX AI Platform landing page.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your values

# 3. Start development server
npm run dev

# 4. Start production server
npm start
```

Server runs at: `http://localhost:5000`

---

## 📁 Project Structure

```
apex-backend/
├── src/
│   ├── index.js                  # Entry point
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── metrics.routes.js
│   │   ├── pricing.routes.js
│   │   ├── contact.routes.js
│   │   ├── newsletter.routes.js
│   │   └── dashboard.routes.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── metrics.controller.js
│   │   ├── pricing.controller.js
│   │   ├── contact.controller.js
│   │   ├── newsletter.controller.js
│   │   └── dashboard.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   └── data/
│       └── store.js              # In-memory store (replace with DB)
├── .env.example
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

### Health
| Method | Endpoint   | Description       |
|--------|------------|-------------------|
| GET    | `/health`  | Server health check |

### Auth — `/api/auth`
| Method | Endpoint        | Auth     | Description       |
|--------|-----------------|----------|-------------------|
| POST   | `/register`     | Public   | Create account    |
| POST   | `/login`        | Public   | Login             |
| GET    | `/me`           | 🔒 JWT   | Get current user  |
| PATCH  | `/me`           | 🔒 JWT   | Update profile    |

### Metrics — `/api/metrics`
| Method | Endpoint        | Auth   | Description              |
|--------|-----------------|--------|--------------------------|
| GET    | `/live`         | Public | Live performance metrics |
| GET    | `/chart`        | Public | Chart data (24h/7d/30d)  |
| GET    | `/summary`      | Public | Stats summary + regions  |

### Pricing — `/api/pricing`
| Method | Endpoint        | Auth   | Description         |
|--------|-----------------|--------|---------------------|
| GET    | `/plans`        | Public | All pricing plans   |
| GET    | `/plans/:id`    | Public | Single plan details |
| POST   | `/checkout`     | Public | Start checkout      |

### Contact — `/api/contact`
| Method | Endpoint | Auth   | Description           |
|--------|----------|--------|-----------------------|
| POST   | `/`      | Public | Submit contact form   |
| GET    | `/`      | Public | Get all messages      |

### Newsletter — `/api/newsletter`
| Method | Endpoint        | Auth   | Description         |
|--------|-----------------|--------|---------------------|
| POST   | `/subscribe`    | Public | Subscribe           |
| DELETE | `/unsubscribe`  | Public | Unsubscribe         |
| GET    | `/subscribers`  | Public | List subscribers    |

### Dashboard — `/api/dashboard`
| Method | Endpoint    | Auth   | Description          |
|--------|-------------|--------|----------------------|
| GET    | `/overview` | 🔒 JWT | User dashboard data  |
| GET    | `/activity` | 🔒 JWT | Recent activity feed |
| GET    | `/regions`  | 🔒 JWT | Region status        |

---

## 🧪 Test the API (with curl)

```bash
# Health check
curl http://localhost:5000/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"Test@1234"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@apex.io","password":"Demo@1234"}'

# Live metrics
curl http://localhost:5000/api/metrics/live

# Chart data
curl http://localhost:5000/api/metrics/chart?period=7d

# Pricing plans
curl http://localhost:5000/api/pricing/plans

# Contact form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@co.com","message":"I want to learn more about APEX Pro"}'

# Newsletter subscribe
curl -X POST http://localhost:5000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@co.com","name":"Jane"}'

# Protected route (use token from login)
curl http://localhost:5000/api/dashboard/overview \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🔐 Demo Login
```
Email:    demo@apex.io
Password: Demo@1234
```

---

## 🛠 Connect to React Frontend

In your React app, call the API like this:

```js
// src/services/api.js
const BASE_URL = "http://localhost:5000/api";

export const getMetrics = () =>
  fetch(`${BASE_URL}/metrics/live`).then(r => r.json());

export const getPlans = () =>
  fetch(`${BASE_URL}/pricing/plans`).then(r => r.json());

export const login = (email, password) =>
  fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then(r => r.json());
```

---

## 🔮 Production Upgrades (Next Steps)

| Feature     | Upgrade To                        |
|-------------|-----------------------------------|
| Database    | MongoDB (Mongoose) or PostgreSQL  |
| Email       | Nodemailer + SendGrid             |
| Payments    | Stripe SDK                        |
| Auth        | Refresh tokens + Redis sessions   |
| Deployment  | Railway / Render / AWS EC2        |
