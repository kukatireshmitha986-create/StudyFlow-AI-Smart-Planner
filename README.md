# StudyFlow – AI-Powered Smart Study Planner

<p align="center">
  <img src="https://img.shields.io/badge/Full%20Stack-MERN-16A34A?style=for-the-badge" alt="MERN Stack"/>
  <img src="https://img.shields.io/badge/Machine%20Learning-Python%20%7C%20FastAPI-2563EB?style=for-the-badge" alt="Machine Learning"/>
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge" alt="MongoDB"/>
</p>

<p align="center">
  <strong>Plan Smarter. Study Better. Achieve More.</strong>
  <br/>
  An intelligent study management platform designed to help students organize learning, monitor academic progress, and build productive study habits.
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/login">Live Application</a> •
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner">Source Code</a> •
  <a href="https://studyflow-ml-service.onrender.com/docs">ML API Documentation</a>
</p>

---

## About the Project

**StudyFlow** is a full-stack smart study planner developed to make student learning more organized, measurable, and productive.

It provides a centralized platform where students can:

- Plan and organize study sessions.
- Manage subjects, topics, and schedules.
- Monitor completed and pending sessions.
- Analyze subject-wise study progress.
- Track productivity and learning consistency.
- Access study guidance and productivity tools.

The project combines the MERN stack with a separate Python-based machine learning service to explore intelligent study management and predictive analytics.

### The Problem It Addresses

Students often struggle with unorganized schedules, inconsistent study habits, difficulty tracking academic tasks, and limited visibility into their learning progress.

StudyFlow addresses these challenges through structured study planning, progress tracking, analytics, and personalized rule-based guidance.

## Live Application

| Component | Link |
|---|---|
| Frontend Application | [Open StudyFlow](https://study-flow-red-eta.vercel.app/login) |
| Backend API | [Backend Service](https://studyflow-backend-qnxc.onrender.com) |
| Machine Learning Service | [ML Service](https://studyflow-ml-service.onrender.com) |
| ML Swagger Documentation | [Explore API Documentation](https://studyflow-ml-service.onrender.com/docs) |

*These are the previously configured deployment URLs. Redeployment is required after the latest development changes to ensure the live application matches the final repository version.*

## Features

### Secure Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API endpoints.
- User-specific data access.

### Smart Study Planner
- Create, view, update, and delete study sessions.
- Organize subjects and topics.
- Schedule study dates and durations.
- Configure reminder times.
- Track session completion status.

### Study Analytics
- Study progress overview.
- Completed and pending session tracking.
- Subject-wise analytics.
- Study duration analysis.
- Visual progress reports.

### AI Study Assistant
- Daily study planning guidance.
- Progress analysis.
- Study consistency recommendations.
- Pending work suggestions.
- Rule-based personalized insights.

### Productivity Tools
- Focus mode.
- Study notes.
- Revision planning.
- Quizzes.
- Challenges and achievements.
- Notifications.

### Experimental Machine Learning Service
- Python-based prediction API.
- FastAPI service.
- Study completion prediction endpoint.
- Scikit-learn-based prediction components.

**Implementation note:** The current AI Study Assistant provides predefined, rule-based guidance. The separate ML service is experimental and is not fully integrated into the main application. Its prediction output should not be interpreted as a verified production model accuracy.

## Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,nodejs,express,mongodb,python,fastapi,html,css,git,github,vscode" alt="Technology Stack"/>
</p>

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Machine Learning | Python, pandas, NumPy, scikit-learn, joblib |
| ML API | FastAPI |
| API Testing | Postman |
| Development Tools | Git, GitHub, VS Code |
| Deployment | Vercel, Render |

## System Architecture

```mermaid
flowchart TB
    A["Student"] --> B["React + Vite Frontend"]
    B --> C["Node.js + Express Backend"]
    C --> D["JWT Authentication"]
    C --> E["Mongoose ODM"]
    E --> F[("MongoDB Atlas")]
    C --> G["Study Sessions and Analytics"]
    B -.-> H["Separate ML Service"]
    H --> I["Python + FastAPI"]
    I --> J["Scikit-learn Prediction API"]
```

The main application handles authentication, study session management, database operations, and analytics. The experimental ML service operates separately through its own FastAPI endpoint.

## Database Design

StudyFlow uses **MongoDB Atlas** for persistent data storage and Mongoose for schema modeling.

### Collections

| Collection | Description |
|---|---|
| `users` | Stores registered user information and authentication-related data. |
| `studysessions` | Stores study sessions, schedules, durations, reminders, completion statuses, and associated user references. |

### User Model

- Name
- Email
- Hashed password
- Timestamps

### Study Session Model

- Subject
- Topic
- Study date
- Duration in minutes
- Reminder time
- Completion status
- Associated user reference

User-specific authorization ensures that authenticated students can manage only their own study sessions.

## Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API endpoints.
- User-specific resource authorization.
- Input validation.
- Unauthorized-access handling.
- Environment variables for sensitive configuration.

**Security practice:** Real `.env` files, database credentials, connection strings, and JWT secrets must never be committed to GitHub. Only placeholder environment templates should be shared.

## API Testing

The backend API was tested using Postman to verify the main application workflows.

### Verified API Operations

| API Operation | Verification |
|---|---|
| Backend health check | Verified |
| User login | Verified |
| Retrieve study sessions | Verified |
| Create study session | Verified |
| Retrieve session by ID | Verified |
| Update study session | Verified |
| Delete study session | Verified |
| AI analytics endpoint | Verified |

### Additional Validation Scenarios

The Postman collection includes scenarios for authorization, invalid tokens, missing fields, invalid duration, reminder time, status, and session IDs.

These additional scenarios should be reported as passed only after their individual execution and verification.

**Testing scope:** The main authentication, session CRUD, analytics, and ML API workflows have been verified. No unverified overall test count or pass percentage is claimed here.

## Project Structure

```text
StudyFlow-AI-Smart-Planner/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── assets/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── docs/
│
├── ml-service/
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── docs/
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf
│   ├── StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf
│   ├── StudyFlow_Postman_API_Testing_and_Evidence_Documentation (1).pdf
│   └── StudyFlow_Postman_Collection.json
│
├── .gitignore
└── README.md
```

*The structure above is an overview. Refer to the repository for the complete implementation.*

## Getting Started

### Prerequisites

- Node.js and npm.
- Python 3.11 or compatible version.
- MongoDB Atlas account or MongoDB connection.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git

cd StudyFlow-AI-Smart-Planner
```

### 2. Configure and Start the Backend

```bash
cd server
npm install
```

Create a local `.env` file using the variables defined in the backend configuration or `.env.example`, if available.

Configure the required MongoDB connection string, JWT secret, and server port.

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Configure the frontend API URL using the environment variable expected by the client.

### 4. Start the Machine Learning Service

Open another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI application using the actual application module configured in the ML service:

```bash
uvicorn app.main:app --reload
```

The interactive API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

*The ML service requires its trained model artifact for prediction requests. The prediction endpoint may return a model-not-trained response if the artifact is unavailable.*

## Project Documentation

All academic project documentation is maintained in the `docs/` directory.

| Document | Format | Access |
|---|---|---|
| StudyFlow – AI-Powered Smart Study Planner Final Project Report | PDF | [View Project Report](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| StudyFlow – Final Project Presentation | PPTX | [Download Presentation](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| StudyFlow – MongoDB Database Design and Implementation Documentation | PDF | [View MongoDB Documentation](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| StudyFlow – Postman API Testing and Evidence Documentation | PDF | [View Postman Documentation](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| StudyFlow – Postman API Collection | JSON | [View Postman Collection](docs/StudyFlow_Postman_Collection.json) |

## Future Enhancements

- Integrate a fully trained ML model into the main application.
- Improve study completion prediction using real-world study activity.
- Develop more advanced personalized study recommendations.
- Enhance reminder and notification functionality.
- Expand analytics and reporting capabilities.
- Introduce additional automated and performance testing.
- Improve intelligent learning and productivity features.

## Developer

<p align="center">
  <strong>K. Reshmitha</strong>
  <br/>
  B.Tech – Artificial Intelligence and Data Science
  <br/>
  Prathyusha Engineering College
  <br/>
  2024–2028
  <br/><br/>
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github" alt="GitHub Profile"/>
  </a>
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn Profile"/>
  </a>
</p>

---

<p align="center">
  <strong>StudyFlow — Plan Smarter. Study Better. Grow Consistently.</strong>
  <br/>
  Built to make learning more organized, productive, and measurable.
</p>
