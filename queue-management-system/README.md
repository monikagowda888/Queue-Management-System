# 🎫 Queue Management System

A full-stack, **microservices-based** Queue Management System built with **Node.js**, **Express**, **MongoDB**, and **React (Vite)**.

---

## 🏗️ Architecture

```
                        ┌──────────────────────┐
                        │      React (Vite)     │
                        │    Frontend  :3000    │
                        └──────────┬───────────┘
                                   │ HTTP
                        ┌──────────▼───────────┐
                        │     API Gateway       │
                        │       :5000           │
                        └──┬────┬────┬─────┬───┘
                           │    │    │     │
               ┌───────────┘    │    │     └───────────────┐
               ▼                ▼    ▼                     ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │ User Service │  │Queue Service │  │ Slot Service │  │Notif Service │
    │    :5001     │  │    :5002     │  │    :5003     │  │    :5004     │
    │   userDB     │  │   queueDB    │  │   slotDB     │  │notificationDB│
    └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

---

## 📁 Folder Structure

```
queue-management-system/
├── docker-compose.yml
│
├── api-gateway/
│   ├── server.js
│   ├── .env
│   ├── Dockerfile
│   └── package.json
│
├── user-service/
│   ├── server.js
│   ├── config/db.js
│   ├── models/User.js
│   ├── controllers/userController.js
│   ├── routes/userRoutes.js
│   ├── .env
│   └── Dockerfile
│
├── queue-service/
│   ├── server.js
│   ├── config/db.js
│   ├── models/Queue.js
│   ├── controllers/queueController.js
│   ├── routes/queueRoutes.js
│   ├── .env
│   └── Dockerfile
│
├── slot-service/
│   ├── server.js
│   ├── config/db.js
│   ├── models/Slot.js
│   ├── controllers/slotController.js
│   ├── routes/slotRoutes.js
│   ├── .env
│   └── Dockerfile
│
├── notification-service/
│   ├── server.js
│   ├── config/db.js
│   ├── models/Notification.js
│   ├── controllers/notificationController.js
│   ├── routes/notificationRoutes.js
│   ├── .env
│   └── Dockerfile
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── nginx.conf
    ├── Dockerfile
    ├── .env
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── context/AuthContext.jsx
        ├── services/api.js
        ├── components/
        │   ├── Navbar.jsx / .css
        │   ├── TokenCard.jsx / .css
        │   └── QueueStatus.jsx / .css
        └── pages/
            ├── Home.jsx / .css
            ├── Login.jsx
            ├── Register.jsx
            ├── Auth.css
            ├── BookToken.jsx / .css
            └── MyQueue.jsx / .css
```

---

## 🚀 Quick Start

### Option 1 — Docker Compose (recommended)

```bash
git clone <repo-url>
cd queue-management-system
docker-compose up --build
```

| Service             | URL                        |
|---------------------|----------------------------|
| Frontend            | http://localhost:3000      |
| API Gateway         | http://localhost:5000      |
| User Service        | http://localhost:5001      |
| Queue Service       | http://localhost:5002      |
| Slot Service        | http://localhost:5003      |
| Notification Service| http://localhost:5004      |

---

### Option 2 — Run locally (no Docker)

**Prerequisites:** Node.js 18+, MongoDB running on `localhost:27017`

Update each `.env` file — replace `mongodb:27017` with `localhost:27017`.

```bash
# Terminal 1 — User Service
cd user-service && npm install && npm run dev

# Terminal 2 — Queue Service
cd queue-service && npm install && npm run dev

# Terminal 3 — Slot Service
cd slot-service && npm install && npm run dev

# Terminal 4 — Notification Service
cd notification-service && npm install && npm run dev

# Terminal 5 — API Gateway
cd api-gateway && npm install && npm run dev

# Terminal 6 — Frontend
cd frontend && npm install && npm run dev
```

---

## 🔌 API Reference

All requests go through the **API Gateway at `:5000`**.

### Users
| Method | Endpoint                        | Description        |
|--------|---------------------------------|--------------------|
| POST   | `/api/users/register`           | Register user      |
| POST   | `/api/users/login`              | Login user         |
| GET    | `/api/users/:id`                | Get user profile   |

### Queues
| Method | Endpoint                        | Description             |
|--------|---------------------------------|-------------------------|
| POST   | `/api/queues/book`              | Book a token            |
| GET    | `/api/queues`                   | Get all queues (today)  |
| GET    | `/api/queues/user/:userId`      | Get user's tokens       |
| GET    | `/api/queues/status/:tokenCode` | Get token status        |
| PATCH  | `/api/queues/:id/status`        | Update token status     |
| DELETE | `/api/queues/:id`               | Cancel token            |

### Slots
| Method | Endpoint                        | Description             |
|--------|---------------------------------|-------------------------|
| POST   | `/api/slots/assign`             | Assign time slot        |
| GET    | `/api/slots`                    | Get all slots           |
| GET    | `/api/slots/queue/:queueId`     | Get slot for a queue    |
| PATCH  | `/api/slots/:id/status`         | Update slot status      |

### Notifications
| Method | Endpoint                              | Description              |
|--------|---------------------------------------|--------------------------|
| POST   | `/api/notifications/send`             | Send notification        |
| GET    | `/api/notifications/user/:userId`     | User's notifications     |
| GET    | `/api/notifications`                  | All notifications        |
| DELETE | `/api/notifications/:id`              | Delete notification      |

---

## ⚙️ Environment Variables

Each service has its own `.env`. Key variables:

| Service              | Variable              | Default / Example                  |
|----------------------|-----------------------|------------------------------------|
| All services         | `PORT`                | 5001–5004                          |
| All services         | `MONGO_URI`           | `mongodb://mongodb:27017/<dbName>` |
| user-service         | `JWT_SECRET`          | Change in production!              |
| user-service         | `JWT_EXPIRES_IN`      | `7d`                               |
| slot-service         | `SLOT_DURATION_MINUTES` | `10`                             |
| notification-service | `TWILIO_*`            | Add for real SMS alerts            |

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | React 18, Vite, React Router v6     |
| API Gateway  | Node.js, Express, express-http-proxy|
| Microservices| Node.js, Express, Mongoose          |
| Database     | MongoDB (separate DB per service)   |
| Auth         | JWT (jsonwebtoken + bcryptjs)       |
| Container    | Docker, Docker Compose, Nginx       |

---

## 🔒 Security Notes

- Change `JWT_SECRET` to a strong random string in production
- Add rate limiting (e.g., `express-rate-limit`) to the API Gateway
- Enable HTTPS via a reverse proxy (e.g., Nginx, Caddy) in production
- Store secrets in a vault or CI/CD environment — never commit real credentials

---

## 📦 Inter-Service Communication

```
User books token
  └─▶ Queue Service creates queue entry
        ├─▶ Slot Service assigns time slot (HTTP POST)
        └─▶ Notification Service sends alert (HTTP POST)

Admin updates queue status
  └─▶ Notification Service notifies user (HTTP POST)
```
