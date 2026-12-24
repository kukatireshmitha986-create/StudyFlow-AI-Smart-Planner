# StudyFlow – AI-Powered Smart Study Planner

<p align="center">
  <strong>Plan Smarter. Learn Better. Track Your Progress.</strong>
</p>

<p align="center">
  A full-stack study planning application designed to help students organize study sessions, monitor learning progress, and make more informed study decisions.
</p>

<p align="center">
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner">GitHub Repository</a> •
  <a href="https://study-flow-red-eta.vercel.app/">Live Application</a> •
  <a href="https://studyflow-backend-qnxc.onrender.com/">Backend API</a> •
  <a href="https://studyflow-ml-service.onrender.com/docs">ML API Documentation</a>
</p>

---

## 📌 Overview

**StudyFlow** is a full-stack AI-powered smart study planner built to help students manage their academic schedules and improve their study habits.

The application provides a centralized platform where users can create and manage study sessions, track completed and pending tasks, analyze study activity, and access personalized rule-based study recommendations.

The project combines modern web development technologies with a separate experimental machine learning service to explore how predictive analytics can support better study planning.

### 🎯 Project Objectives

- Simplify academic scheduling and study session management.
- Provide secure, user-specific access to study information.
- Track study progress through analytics and visual insights.
- Identify areas where students can improve their study consistency.
- Explore machine learning-based study completion prediction.

---

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.
- User-specific study session access.
- Server-side validation and authorization.

### 📚 Smart Study Planning
- Create, view, update, and delete study sessions.
- Organize sessions by subject and topic.
- Schedule study dates and reminder times.
- Set planned study durations.
- Track Pending and Completed sessions.
- Monitor overdue and upcoming study tasks.

### 📊 Dashboard & Analytics
- Overview of total, completed, and pending sessions.
- Study completion rate.
- Planned and completed study duration.
- Subject-wise study analytics.
- Visual progress monitoring.
- Improvement areas and study recommendations.

### 🤖 AI Study Assistant
- Predefined study guidance and recommendations.
- Quick prompts for planning and improving consistency.
- Suggestions based on available study analytics.
- Assistance with identifying pending work and improvement areas.

*Note: The current assistant provides rule-based guidance; it is not a generative AI chatbot.*

### 🧠 Experimental Machine Learning Service
- Separate Python-based prediction service.
- Random Forest classification model.
- Study completion probability estimation.
- Uses study activity indicators such as completion rate, planned duration, and overdue sessions.
- FastAPI-based prediction endpoint.

*Note: The ML component is an experimental prototype trained using synthetic data. It is separate from the main application workflow and is not a production-ready prediction system.*

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Machine Learning | Python, Pandas, NumPy, Scikit-learn |
| ML API | FastAPI, Uvicorn |
| Model Persistence | Joblib |
| API Testing | Postman |
| Development Tools | VS Code, Git, GitHub |
| Deployment | Vercel, Render |

---

## 🏗️ System Architecture

StudyFlow follows a modular architecture consisting of a React frontend, Node.js backend, MongoDB database, and a separate machine learning service.

```text
                 STUDENT / USER
                       |
                       v
             REACT FRONTEND (VITE)
                       |
                       v
              EXPRESS REST API
                       |
              JWT AUTHENTICATION
                       |
                       v
                 MONGODB
             (Users & Sessions)

          SEPARATE ML PROTOTYPE
                       |
                       v
                FASTAPI SERVICE
                       |
                       v
           RANDOM FOREST MODEL
                       |
                       v
             PREDICTION RESPONSE
```

---

## ⚙️ Core Application Modules

| Module | Description |
|---|---|
| Authentication | Registration, login, and secure access |
| Dashboard | Study overview and progress summary |
| Study Planner | Study session creation and management |
| Analytics | Study statistics and progress visualization |
| AI Assistant | Rule-based study guidance |
| Notes | Personal study notes |
| Focus | Dedicated study focus interface |
| Revision | Revision planning |
| Quizzes | Quiz-related learning interface |
| Reports | Study progress reporting |
| Achievements | Study milestone tracking |
| Challenges | Study consistency challenges |
| Profile & Settings | User profile and application preferences |

---

## 🔌 REST API Overview

The backend exposes RESTful endpoints for authentication, session management, and analytics.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Study Sessions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve authenticated user's sessions |
| GET | `/api/sessions/:id` | Retrieve a specific session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

### Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/ai/analytics` | Retrieve study analytics |

### Machine Learning API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/predict/completion` | Predict study completion probability |

**ML API documentation:** [Open FastAPI Swagger UI](https://studyflow-ml-service.onrender.com/docs)

---

## 🗄️ Database Design

StudyFlow uses MongoDB with Mongoose for schema definition, validation, and data management.

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |
| timestamps | Creation and update timestamps |

### StudySession Collection

| Field | Description |
|---|---|
| subject | Study subject |
| topic | Specific topic |
| studyDate | Scheduled study date |
| duration | Planned duration in minutes |
| reminderTime | Reminder time |
| status | Pending or Completed |
| user | Reference to the associated user |
| timestamps | Creation and update timestamps |

Each study session is associated with its owner, ensuring that authenticated users access only their own session records.

---

## 🧪 Testing & Validation

Testing was performed using Postman and the deployed API services.

Verified core workflows include:

- Backend health check.
- User login and JWT authentication.
- Authenticated session retrieval.
- Study session creation.
- Session retrieval and persistence.
- Session updates and completion status changes.
- Session deletion.
- AI analytics endpoint.
- ML prediction endpoint returning a successful response.

The Postman collection also includes additional validation and authentication test scenarios.

**Testing resources:**
- [Postman Collection](docs/StudyFlow_Postman_Collection.json)
- [Postman API Testing & Evidence Documentation](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf)

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js and npm
- Python 3.11+
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git

cd StudyFlow-AI-Smart-Planner
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file using the variables and placeholders provided in the server's `.env.example` file.

Configure your MongoDB connection and authentication secrets locally.

Start the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create the frontend `.env` file using the provided `.env.example` template and configure the backend API URL.

Start the frontend:

```bash
npm run dev
```

### 4. Run the Machine Learning Service

Open another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI service:

```bash
uvicorn app.main:app --reload
```

Open the Swagger documentation at:

```text
http://127.0.0.1:8000/docs
```

*Note: The ML prediction endpoint requires a trained model artifact. The experimental service may return a model-not-trained response until the model has been trained and saved.*

---

## 📂 Project Documentation

All academic project documents are available in the `docs/` directory.

| Document | Format | Access |
|---|---|---|
| Final Project Report | PDF | [View Report](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| Final Project Presentation | PPTX | [View Presentation](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| MongoDB Database Design & Implementation | PDF | [View Documentation](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| Postman API Testing & Evidence | PDF | [View Documentation](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| Postman Collection | JSON | [View Collection](docs/StudyFlow_Postman_Collection.json) |

---

## 🌐 Deployment

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [StudyFlow Application](https://study-flow-red-eta.vercel.app/) |
| Backend | Render | [StudyFlow Backend](https://studyflow-backend-qnxc.onrender.com/) |
| ML Service | Render | [ML API Swagger](https://studyflow-ml-service.onrender.com/docs) |

*Deployment URLs are the previously configured deployment addresses. The live services should be checked and redeployed after the latest repository changes to ensure they match the final source code.*

---

## 🔮 Future Enhancements

- Integrate the ML prediction service into the main application.
- Train the prediction model using validated real-world study activity data.
- Introduce adaptive study schedules based on individual progress.
- Add intelligent revision recommendations.
- Implement email, push, or external reminder notifications.
- Add richer learning analytics and progress reports.
- Explore generative AI-based study assistance.

---

## 💡 Key Learning Outcomes

Developing StudyFlow provided practical experience in:

- Building a full-stack application using the MERN stack.
- Designing REST APIs and managing application data.
- Implementing authentication and authorization.
- Working with MongoDB schemas and relationships.
- Developing responsive React interfaces.
- Testing API workflows using Postman.
- Building a separate machine learning prediction service.
- Organizing code using modular project architecture.
- Managing source code and project documentation using Git and GitHub.
- Understanding deployment workflows across frontend and backend services.

---

## 👩‍💻 Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science  
Prathyusha Engineering College

**Areas of Interest**
- Data Analytics
- Python & SQL
- Artificial Intelligence and Machine Learning
- Full-Stack Development
- Data Visualization

**Connect with me:**

- [LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)
- [GitHub](https://github.com/kukatireshmitha986-create)

---

<p align="center">
  <strong>StudyFlow – Plan Smarter. Learn Better. Achieve More.</strong>
</p>
