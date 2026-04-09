# Task Manager API

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express.js-Backend-black)
![Prisma](https://img.shields.io/badge/Prisma-ORM-blue)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange)
![JWT](https://img.shields.io/badge/Auth-JWT-yellow)
![Status](https://img.shields.io/badge/Status-Production--Ready-success)

A production-ready backend system for managing tasks with secure authentication, built using Node.js, Express, Prisma, and MySQL.

---

## Features

### Authentication
- User signup and login
- JWT-based authentication
- Refresh token system
- Email verification
- Forgot and reset password
- Google OAuth integration

### Task Management
- Create, update, and delete tasks
- Retrieve user-specific tasks
- Task status management using enum (PENDING, COMPLETED)

### Advanced Features
- Due dates
- Categories
- Search functionality
- Pagination
- Filtering by status and category

---

## Tech Stack

| Layer        | Technology      |
|-------------|------------------|
| Backend     | Node.js, Express |
| Database    | MySQL            |
| ORM         | Prisma           |
| Auth        | JWT              |
| Validation  | Zod              |
| Email       | Nodemailer       |

---

## Project Structure
```bash

src/
│
├── config/
│   ├── db.ts
│   └── passport.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.routes.ts
│   │   ├── auth.validation.ts
│   │   └── auth.utils.ts
│   │
│   └── task/
│       ├── task.controller.ts
│       ├── task.service.ts
│       ├── task.routes.ts
│       └── task.validation.ts
│
├── middlewares/
│   ├── auth.middleware.ts
│   └── validate.middleware.ts
│
├── utils/
│   └── mailer.ts
│
├── types/
│   └── auth.types.ts
│
├── app.ts
└── server.ts

prisma/
├── schema.prisma
└── migrations/
```

---

## Environment Variables

Create a `.env` file in the root directory:


DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/db_name"

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_email_password

BASE_URL=http://localhost:5000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret


---

## Installation and Setup


git clone https://github.com/Swapnil0717/TaskManagerApi.git

cd task-manager-api

npm install

npx prisma migrate dev

npx prisma generate

npm run dev


---

## API Endpoints

### Authentication Routes

| Method | Endpoint                        | Description                |
|--------|---------------------------------|----------------------------|
| POST   | /api/auth/signup               | Register user              |
| GET    | /api/auth/verify-email         | Verify email               |
| POST   | /api/auth/login                | Login                      |
| POST   | /api/auth/refresh-token        | Get new access token       |
| POST   | /api/auth/logout               | Logout                     |
| POST   | /api/auth/forgot-password      | Send reset email           |
| POST   | /api/auth/reset-password       | Reset password             |

---

### Task Routes

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | /api/tasks           | Create task        |
| GET    | /api/tasks           | Get all tasks      |
| PUT    | /api/tasks/:id       | Update task        |
| DELETE | /api/tasks/:id       | Delete task        |

---

## Query Parameters (Tasks)

| Parameter | Example                          | Description                  |
|----------|----------------------------------|------------------------------|
| page     | ?page=1                          | Pagination page              |
| limit    | ?limit=10                        | Number of results            |
| status   | ?status=COMPLETED                | Filter by status             |
| category | ?category=Work                   | Filter by category           |
| search   | ?search=Node                     | Search by task title         |

---

## Authentication

All protected routes require a Bearer token:


Authorization: Bearer <accessToken>


---

## Postman Collection

Use the following Postman collection to test all APIs:

https://www.postman.com/pranavpathhare0987-6030710/workspace/zorvyn/collection/51214001-dad42a27-f80a-4a43-bd11-dfde187668d9?action=share&source=copy-link&creator=51214001

---

## Architecture Highlights

- Modular architecture (Controller → Service → Database)
- Stateless authentication using JWT
- Secure refresh token storage (hashed)
- Enum-based task status for scalability
- Centralized validation using Zod
- Production-grade middleware (Helmet, CORS, Rate Limiting)

---
