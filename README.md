# 🍔 Snackra

Snackra is a full-stack food application built with a modern React frontend and a Node/Express backend.  
It provides authentication and food management APIs with a Vite-powered UI.

---

## 🚀 Tech Stack

### Frontend
- React
- Vite
- CSS
- ESLint

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- dotenv

---

## 📁 Project Structure
```
│
├── backend
│ ├── config
│ │ └── db.js
│ ├── controllers
│ │ ├── authController.js
│ │ └── foodController.js
│ ├── lib
│ │ └── utils.js
│ ├── middleware
│ │ └── auth.middleware.js
│ ├── models
│ │ ├── foodModel.js
│ │ └── user.model.js
│ ├── routes
│ │ ├── authRoute.js
│ │ └── foodRoute.js
│ ├── .env
│ ├── server.js
│ └── package.json
│
├── frontend
│ ├── public
│ ├── src
│ │ ├── assets
│ │ ├── components
│ │ ├── pages
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── index.html
│ ├── vite.config.js
│ └── package.json
│
├── .gitignore
└── README.md
```


---

## ✨ Features

- User Authentication (JWT)
- Protected Routes
- Food CRUD APIs
- Modular Backend Architecture
- React Component Based UI
- Vite for fast frontend builds
- Environment Variable Support

---

## 🛠 Installation

### 1. Clone the repository

```bash
git clone https://github.com/CodeBySushant/Snackra.git
cd Snackra
```

### 2. To Run
``` bash
Frontend:
npm run dev
npm run build

Backend:
npm start
npm run dev
```
---

#Author : 
Sushant

GitHub: https://github.com/CodeBySushant

