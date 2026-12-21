# 🚀 StudyFlow — AI-Powered Smart Study Planner

### Plan Better. Learn Smarter. Achieve More.

**StudyFlow** is a full-stack Smart Study Planner designed to help students organize their learning, manage study sessions, monitor productivity, identify weak topics, and gain AI-powered study insights.

Built using the **MERN stack**, with an integrated **Python-based ML service**, StudyFlow brings study planning, progress tracking, analytics, and intelligent learning assistance together in one platform.

<p align="center">

  <a href="https://github.com/kukatireshmitha986-create/StudyFlow">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository"/>
  </a>
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Python-ML_Service-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>

</p>

---

## 📌 1. Project Overview

Students often find it challenging to maintain consistent study schedules, track completed learning activities, identify areas that need improvement, and understand their productivity.

StudyFlow addresses these challenges through a centralized learning management platform.

Users can:
- Create and manage personalized study schedules.
- Track study sessions and completion status.
- Monitor daily learning progress.
- Use a dedicated focus timer.
- Review weak topics and revision activities.
- Explore analytics and performance reports.
- Access AI-assisted study insights.
- Monitor achievements and learning challenges.

**Project Type:** Full-Stack Web Application  
**Architecture:** MERN + Python ML Service  
**Development Approach:** AI-Assisted Development

## ✨ 2. Key Features

### 🔐 Authentication and Account Management
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Protected application routes.
- User-specific study data.

### 📚 Study Planning
- Create, view, edit, and delete study sessions.
- Organize learning by subject and topic.
- Manage study schedules and durations.
- Track pending and completed sessions.

### ⏱️ Focus Room
- Dedicated focus timer.
- Start, pause, and reset controls.
- Focus-duration settings.
- Study-session tracking support.

### 📈 Learning Progress and Analytics
- Daily study progress.
- Learning activity summaries.
- Analytics and reports.
- Revision tracking.
- Weak-topic tracking.

### 🤖 AI-Powered Learning Support
- AI study insights.
- AI assistant interface.
- ML-backed prediction service.
- Learning analytics to support better study decisions.

### 🏆 Motivation and Productivity
- Achievements.
- Learning challenges.
- Personalized profile.
- Application settings and notifications.

## 📸 3. Application Screenshots

Screenshots below demonstrate the application's interface and major features.

### Authentication

<p align="center">
  <img src="screenshots/16-register.png" width="48%" alt="StudyFlow Registration"/>
  <img src="screenshots/17-login.png" width="48%" alt="StudyFlow Login"/>
</p>

### Dashboard and Study Planning

<p align="center">
  <img src="screenshots/18-dashboard.png" width="90%" alt="StudyFlow Dashboard"/>
  <img src="screenshots/19-study-planner.png" width="90%" alt="Study Planner"/>
  <img src="screenshots/20-edit-session.png" width="90%" alt="Edit Study Session"/>
</p>

### Focus and Learning Improvement

<p align="center">
  <img src="screenshots/21-focus-room.png" width="90%" alt="Focus Room"/>
  <img src="screenshots/22-revision-tracker.png" width="90%" alt="Revision Tracker"/>
  <img src="screenshots/23-weak-topics.png" width="90%" alt="Weak Topics"/>
</p>

### AI and Analytics

<p align="center">
  <img src="screenshots/24-ai-study-insights.png" width="90%" alt="AI Study Insights"/>
  <img src="screenshots/25-analytics-reports.png" width="90%" alt="Analytics and Reports"/>
</p>

### Achievements and Personalization

<p align="center">
  <img src="screenshots/26-achievements.png" width="90%" alt="Achievements"/>
  <img src="screenshots/27-challenges.png" width="90%" alt="Challenges"/>
  <img src="screenshots/28-settings.png" width="90%" alt="Settings"/>
  <img src="screenshots/29-profile.png" width="90%" alt="User Profile"/>
</p>

### MongoDB Database

<p align="center">
  <img src="screenshots/30-mongodb-users.png" width="90%" alt="MongoDB Users Collection"/>
  <img src="screenshots/31-mongodb-studysessions.png" width="90%" alt="MongoDB StudySessions Collection"/>
</p>

## 🛠️ 4. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Routing | React Router |
| State Management | React Hooks and Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcrypt |
| Machine Learning Service | Python, FastAPI |
| ML Libraries | Pandas, NumPy, Scikit-learn |
| Model Utilities | Joblib |
| API Testing | Postman |
| Frontend Build | Vite |
| Version Control | Git and GitHub |
| Deployment | Vercel, Render |
| Development Assistance | ChatGPT |

## 🏗️ 5. System Architecture

StudyFlow uses a modular architecture with a React frontend, Node.js backend, MongoDB database, and a separate Python ML service.

```text
                    STUDYFLOW APPLICATION
                             |
                 +-----------+-----------+
                 |                       |
            REACT FRONTEND          USER INTERFACE
                 |
             REST API
                 |
          NODE.JS + EXPRESS
                 |
       +---------+----------+
       |                    |
  AUTHENTICATION       APPLICATION APIs
   JWT + bcrypt          Controllers
       |                    |
       +---------+----------+
                 |
              MONGOOSE
                 |
             MONGODB
                 

          PYTHON ML SERVICE
                 |
               FASTAPI
                 |
          SCIKIT-LEARN
                 |
        PREDICTION SERVICE
```

## 📂 6. Project Structure

```text
StudyFlow/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── ml-service/
│   ├── app/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
│
├── docs/
│   └── StudyFlow_Postman_Collection.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## 🗄️ 7. Database Design

StudyFlow uses MongoDB with Mongoose models for persistent application data.

### User

The User model supports account registration and authentication.

### StudySession

The StudySession model stores user study activities and their associated information.

Each study session is associated with its owner. Authenticated users can manage their own study data through protected backend endpoints.

## 🔌 8. API and Testing

The backend provides REST API endpoints for authentication, study-session management, and application functionality.

### Core API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/sessions` | Retrieve study sessions |
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions/:id` | Retrieve a specific session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

Protected endpoints require a valid JWT token.

### Postman Testing

The project includes a Postman collection:

`docs/StudyFlow_Postman_Collection.json`

Testing covers authentication, session operations, validation, authorization, and API responses.

Screenshots of testing evidence are maintained in the `screenshots/` directory.

## 🔒 9. Security

Security practices implemented in the application include:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- User-specific study-session access.
- Request validation.
- Environment-based configuration.
- Git ignore rules for sensitive environment files.

Never commit real database credentials, JWT secrets, or `.env` files.

## ⚙️ 10. Local Installation and Setup

### Prerequisites

- Node.js and npm
- Python 3.11 or compatible Python version
- MongoDB Atlas account or local MongoDB
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow.git
cd StudyFlow
```

### Step 2: Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PORT=5000
```

Start the backend:

```bash
npm start
```

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### Step 4: Configure the ML Service

Open another terminal from the project root:

```bash
cd ml-service
python -m venv venv
```

Activate the environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Run the ML service using the FastAPI application entry point:

```bash
uvicorn app.main:app --reload --port 8000
```

## ☁️ 11. Deployment

The project uses the following deployment platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| ML Service | Python/FastAPI service |

Deployment configuration must use the appropriate environment variables for each service.

**Important:** The repository contains updates beyond the earlier deployed version. The live application should be considered updated only after the latest branch has been merged and the frontend, backend, and ML service have been redeployed and verified.

## 🧪 12. Development and Quality Checks

The project uses development and testing tools to improve code quality and reliability.

- ESLint for frontend code checks.
- Vite production build for frontend build verification.
- Postman for API testing.
- Pytest for Python ML service tests.
- Browser-based checks for application pages and interactions.

## 🤖 13. AI-Assisted Development

ChatGPT was used as a development assistant for:

- Understanding project requirements.
- Code implementation guidance.
- Debugging and error resolution.
- Frontend and backend integration.
- ML service development assistance.
- Documentation and README preparation.

AI-generated suggestions were reviewed, integrated, and tested during development. AI assistance supported the development process; it did not replace implementation and verification.

## 🎓 14. Learning Outcomes

This project provided practical experience in:

- Developing a full-stack MERN application.
- Designing MongoDB schemas using Mongoose.
- Creating RESTful APIs using Express.
- Implementing JWT authentication and password security.
- Building reusable React components.
- Using React Hooks, Context API, and React Router.
- Integrating frontend and backend services.
- Developing a Python-based ML service.
- Working with Scikit-learn and FastAPI.
- Testing APIs using Postman.
- Managing Git branches and GitHub repositories.
- Configuring deployment environments.

## 🔮 15. Future Improvements

Potential future enhancements include:

- More advanced personalized study recommendations.
- Expanded learning performance analytics.
- Additional notification integrations.
- Calendar synchronization.
- More ML-powered learning predictions.

## 👩‍💻 16. Developer

### K. Reshmitha

**B.Tech — Artificial Intelligence and Data Science**

Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Developer

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">

  **⭐ If you find StudyFlow interesting, consider giving this repository a star!**

  *Built with React, Node.js, MongoDB, Python, and AI-assisted development.*

  **StudyFlow — Plan Better. Learn Smarter. Achieve More.**

</p>
