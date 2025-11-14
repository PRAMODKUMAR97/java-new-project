# 🎓 CIE MONIT — Continuous Internal Evaluation Monitoring System

CIE MONIT is a **Full Stack Web Application** built to help colleges manage and monitor **students’ marks, attendance, and course performance** in an easy, digital way.

It provides secure login for **students**, **teachers**, and **admins**, and offers a clean dashboard to view and manage academic records.

---

## 🧠 Overview

| Part | Technology | Description |
|------|-------------|--------------|
| **Frontend** | React.js | Builds the visual interface (login, dashboard, tables, etc.) |
| **Backend** | Java (Spring Boot) | Processes requests, connects to database, and handles business logic |
| **Database** | MongoDB | Stores all user, attendance, and course data in JSON format |
| **Authentication** | JWT (JSON Web Token) | Secures user login with digital tokens |
| **Containerization (Optional)** | Docker & Docker Compose | Makes it easy to run backend and database together |

---

## 📁 Project Structure

```
CIE MONIT/
 ├── backend/         → Java Spring Boot backend
 │   ├── pom.xml
 │   ├── Dockerfile
 │   ├── docker-compose.yml
 │   ├── src/
 │   │   ├── main/java/com/canara/ciebackend/
 │   │   │   ├── controller/       → Handles frontend requests
 │   │   │   ├── model/            → Data structure classes (User, Course, etc.)
 │   │   │   ├── repository/       → Connects with MongoDB
 │   │   │   ├── service/          → Contains business logic
 │   │   │   ├── security/         → Handles login, JWT token, access control
 │   │   │   └── CieBackendApplication.java → Main starting point
 │   │   └── resources/application.properties → Backend configuration
 │   └── README.md
 │
 └── frontend/        → React frontend
     ├── package.json
     ├── src/
     │   ├── components/  → Reusable UI elements
     │   ├── pages/       → Dashboard, Login, etc.
     │   └── App.js       → Main React entry point
     └── public/
```

---

## 🚀 Features

- 👩‍🏫 Teacher/Admin login and student management  
- 🎓 Student login and marks dashboard  
- 📅 Attendance tracking  
- 💬 Course and CIE (Internal Evaluation) record management  
- 🔐 Secure authentication with **JWT Tokens**  
- ☁️ MongoDB integration for storing all data  
- 🧭 Clean and responsive React UI  

---

## ⚙️ Technologies Used

### Backend:
- **Java 17+**
- **Spring Boot**
- **Spring Security**
- **MongoDB**
- **Maven**

### Frontend:
- **React.js**
- **Axios (for API calls)**
- **TailwindCSS or Material UI** (optional styling)
- **Recharts / D3.js** (for charts)

---

## 🧩 How It Works (Simple Explanation)

### 🧠 Backend (Java + Spring Boot)
The backend is like the **brain** — it receives requests, processes data, and communicates with MongoDB.

Example flow (Login):
1. React sends user email/password → `/api/auth/login`
2. Backend verifies credentials in MongoDB
3. If valid, backend generates a **JWT token**
4. React stores the token and uses it for every future request

### 🗄️ Database (MongoDB)
MongoDB stores data in JSON format.  
For example, a student record looks like:

```json
{
  "name": "John",
  "email": "john@gmail.com",
  "courses": ["Math", "Physics"],
  "attendance": 87
}
```

Spring Boot connects automatically using **repositories**.

### 💻 Frontend (React)
The frontend is the **face** of the project.  
Users interact with buttons, forms, and charts — React sends/receives data via **APIs**.

Example:
```js
axios.post("http://localhost:8080/api/auth/login", userData);
```

When the backend replies, React updates the page dynamically.

---

## 🔒 JWT Authentication Explained

When you log in:
1. Backend creates a **JWT Token** (like a digital ID card).
2. Frontend saves it in browser storage.
3. Every future request includes:
   ```
   Authorization: Bearer <token>
   ```
4. Backend checks if the token is valid → grants access.

This keeps everything secure and prevents unauthorized access.

---

## 🧰 Step-by-Step Setup (Local)

### 1️⃣ Install Requirements

| Tool | Download Link |
|------|----------------|
| **Java 17+** | [https://adoptium.net](https://adoptium.net) |
| **Maven** | [https://maven.apache.org/download.cgi](https://maven.apache.org/download.cgi) |
| **Node.js** | [https://nodejs.org](https://nodejs.org) |
| **MongoDB** | [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community) |

---

### 2️⃣ Start MongoDB

#### If installed locally:
```bash
mongod
```

#### Or via Docker:
```bash
docker run -d -p 27017:27017 --name mongo_db mongo
```

---

### 3️⃣ Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

✅ Runs on: **http://localhost:8080**

If you open `application.properties`, you’ll see:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/cie_db
spring.data.mongodb.database=cie_db
server.port=8080
```

---

### 4️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

✅ Runs on: **http://localhost:3000**

---

### 5️⃣ Open the App

Go to:  
👉 **http://localhost:3000**

- Sign up or log in as a user  
- Add attendance/marks  
- View data on your dashboard  
- Everything is stored in MongoDB (`cie_db`)

---

## 🔗 How Frontend & Backend Talk

| Action | Frontend (React) | Backend (Java) | Database (MongoDB) |
|--------|------------------|----------------|--------------------|
| Login | Sends email/password | Verifies credentials | Reads user info |
| Add Record | Sends form data | Saves in DB | Creates new document |
| View Records | Requests data | Fetches from DB | Returns JSON |
| Logout | Deletes JWT | Ends session | — |

---

## 🧪 API Examples

| Endpoint | Method | Description |
|-----------|---------|--------------|
| `/api/auth/signup` | POST | Create new user |
| `/api/auth/login` | POST | Login user |
| `/api/cie/add` | POST | Add new CIE record |
| `/api/attendance/add` | POST | Add attendance |
| `/api/attendance/view` | GET | Fetch attendance data |

---

## 🐳 Running with Docker (Optional)

You can run everything in one command:

```bash
cd backend
docker-compose up
```

This will:
- Start MongoDB
- Build and start the Spring Boot backend

---

## 📸 Possible UI Pages (Frontend)

| Page | Description |
|------|--------------|
| **Login / Register** | For user authentication |
| **Dashboard** | Shows student’s CIE and attendance summary |
| **Manage Courses** | For teachers/admins |
| **Profile** | Displays user info |
| **Dark/Light Mode** | Simple theme toggle |

---

## 💡 Concepts You’ll Learn

| Concept | What It Means |
|----------|---------------|
| **Full Stack** | Both backend (server) + frontend (UI) |
| **API** | Bridge between frontend and backend |
| **MongoDB** | Stores data as flexible JSON |
| **Spring Boot** | Framework to build Java backend fast |
| **React** | Framework for interactive UIs |
| **JWT** | Secure way to authenticate users |
| **Maven** | Tool to build/run Java projects |
| **Docker** | Container system to run everything easily |

---

## 🧩 Typical Development Flow

1. Create or modify React component (frontend)
2. Define a REST API endpoint in a controller (backend)
3. Store or read data from MongoDB
4. Test using Postman or browser
5. Commit and deploy!

---

## 🏁 Summary

| Layer | Role |
|--------|------|
| **Frontend (React)** | User interface |
| **Backend (Spring Boot)** | Business logic, authentication |
| **Database (MongoDB)** | Persistent data storage |
| **JWT** | Secure communication |
| **Docker** | Easy deployment |

CIE MONIT =  
👉 Simple + Secure + Scalable Full Stack System for Student Evaluation.

---

## 👨‍💻 Author
**Developed By:** Pramod Kumar  
**Technologies:** React, Spring Boot, MongoDB  
**Purpose:** Academic full-stack project for learning & demonstration.

---

## 🧾 License
This project is for **educational use** only.  
You can modify and reuse it for learning or academic submissions.

---

**⭐ If you learned from this project, give it a star and share!**
