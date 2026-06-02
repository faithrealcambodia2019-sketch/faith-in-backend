<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=220&section=header&text=Faith%20In%20App&fontSize=60&fontColor=fff&animation=twinkling&fontAlignY=38&desc=A%20Social%20Network%20for%20the%20Faith%20Community&descAlignY=58&descSize=20" width="100%"/>

[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![REST API](https://img.shields.io/badge/REST_API-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](#api-endpoints)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](https://opensource.org/licenses/ISC)

> **Connecting believers, ministries, and churches through technology** 🙏

</div>

---

## ✨ Overview

**Faith In App** is a backend REST API powering a professional social networking platform built specifically for the **faith and church community**. Think LinkedIn — but for believers, pastors, worship leaders, ministry workers, and theology students.

Users can share posts, discover ministry job opportunities, connect with others in the faith community, and build their Christian professional network.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Register & login with email and password |
| 📝 **Posts Feed** | Create, view, and like posts in the community feed |
| 💼 **Ministry Jobs** | Browse job listings for churches and faith organizations |
| 👤 **User Profiles** | Personalized profiles with headline, avatar, and connections |
| 🌐 **CORS Enabled** | Ready for frontend integration from any origin |
| ⚡ **Static Serving** | Serves frontend assets directly from the backend |

---

## 🛠️ Tech Stack

```
┌─────────────────────────────────────┐
│           FAITH IN APP              │
│         Backend Architecture        │
├─────────────────────────────────────┤
│  Runtime     │  Node.js             │
│  Framework   │  Express.js v5       │
│  API Style   │  RESTful JSON API    │
│  Middleware  │  CORS, JSON Parser   │
│  Static      │  Express Static      │
└─────────────────────────────────────┘
```

---

## 📦 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/faithrealcambodia2019-sketch/faith-in-backend.git
cd faith-in-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the server
```bash
npm start
```

The server will start at **http://localhost:3000** 🚀

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `POST` | `/api/register` | Register a new user | `{ name, email, password }` |
| `POST` | `/api/login` | Login with credentials | `{ email, password }` |

### 📝 Posts

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/api/posts` | Get all posts | — |
| `POST` | `/api/posts` | Create a new post | `{ content, user }` |
| `POST` | `/api/posts/:id/like` | Toggle like on a post | — |

### 💼 Jobs

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/api/jobs` | Get all ministry job listings | — |

---

## 📋 Example API Usage

### Register a New User
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@church.com", "password": "securepassword"}'
```

**Response:**
```json
{
  "id": 1717200000000,
  "name": "John Doe",
  "email": "john@church.com",
  "headline": "New Member",
  "avatar": "https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff",
  "connectionsCount": "0"
}
```

### Create a Post
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"content": "Blessed Sunday morning! 🙏", "user": {"name": "John Doe", "headline": "Youth Pastor", "avatar": "..."}}'
```

---

## 📁 Project Structure

```
faith-in-backend/
│
├── server.js          # Main Express application & all API routes
├── package.json       # Project metadata & dependencies
├── package-lock.json  # Locked dependency versions
└── public/            # Static frontend files (served automatically)
```

---

## 🔮 Roadmap

- [ ] 🔒 Password hashing with **bcrypt**
- [ ] 🎫 JWT-based authentication tokens
- [ ] 🗄️ MongoDB / PostgreSQL database integration
- [ ] 💬 Comments on posts
- [ ] 🤝 Connections & follow system
- [ ] 🔔 Real-time notifications with **Socket.io**
- [ ] 📧 Email verification
- [ ] 📸 Image upload support

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License** — see the details at [opensource.org/licenses/ISC](https://opensource.org/licenses/ISC).

---

<div align="center">

**Built with ❤️ and Faith in Cambodia 🇰🇭**

[![GitHub](https://img.shields.io/badge/GitHub-faithrealcambodia2019--sketch-100000?style=flat-square&logo=github&logoColor=white)](https://github.com/faithrealcambodia2019-sketch)
[![Email](https://img.shields.io/badge/Email-faithrealcambodia2019%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:faithrealcambodia2019@gmail.com)

*"Connecting believers, one API call at a time."*

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=100&section=footer" width="100%"/>
