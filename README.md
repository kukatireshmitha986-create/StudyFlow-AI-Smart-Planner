 <div align="center">

# STUDYFLOW

### AI-POWERED SMART STUDY PLANNER

**Plan smarter. Study consistently. Achieve more.**

A full-stack study management platform designed to help students organize learning sessions, monitor academic progress, and build better study habits through intelligent insights and predictive analytics.

<br/>

[![Project](https://img.shields.io/badge/PROJECT-AI%20STUDY%20PLANNER-6C63FF?style=for-the-badge)](https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner)
[![React](https://img.shields.io/badge/REACT-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/NODE.JS-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MONGODB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/PYTHON-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)

<br/>

**[Explore Repository](https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner) · [Developer Portfolio](https://github.com/kukatireshmitha986-create/Kukati-Reshmitha-Professional-Portfolio) · [LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)**

</div>

---

## Overview

StudyFlow is a full-stack AI-powered study planner that provides students with a centralized platform to organize study sessions, track completion, analyze learning progress, and improve study consistency.

It combines a responsive React frontend, a secure Node.js and Express backend, MongoDB data storage, and a separate Python-based machine learning prototype.

The platform focuses on transforming everyday study planning into a structured and measurable learning experience.

## What Makes StudyFlow Different?

| Capability | What it offers |
|---|---|
| Smart Study Planning | Organize subjects, topics, dates, durations, and reminders. |
| Progress Analytics | Monitor completed sessions, pending tasks, and study performance. |
| AI Study Insights | Receive rule-based recommendations based on study activity. |
| ML Completion Prediction | Experiment with machine learning-based completion probability predictions. |
| Secure Authentication | Protect accounts and personal study data using JWT and password hashing. |
| Dedicated Dashboard | Access study activity and progress through a centralized interface. |

## Key Features

### Study Management
- Create, view, update, and delete study sessions.
- Organize learning by subject and topic.
- Set study dates, durations, and reminder times.
- Mark sessions as Pending or Completed.
- Access only the authenticated user's study sessions.

### Analytics & Insights
- Track total, completed, and pending sessions.
- Monitor study completion rates.
- Analyze subject-wise study activity.
- Identify improvement areas.
- View recommendations based on study progress.

### AI & Machine Learning
- AI Assistant with predefined study guidance and quick prompts.
- Separate FastAPI-based machine learning service.
- Experimental study completion prediction using a Random Forest model.
- Structured prediction API for study-related inputs.

*Note: The AI Assistant currently provides rule-based guidance. The ML service is a separate experimental prototype trained using synthetic data; it is not integrated into the main application workflow.*

### Security
- JWT-based authentication.
- Password hashing with bcrypt.
- Protected API routes.
- User-specific study session access.
- Input validation and MongoDB schema validation.

## Technology Stack

<div align="center">

| Frontend | Backend | Database | Machine Learning |
|---|---|---|---|
| React | Node.js | MongoDB Atlas | Python |
| Vite | Express.js | Mongoose | FastAPI |
| JavaScript | JWT | | Scikit-learn |
| CSS | bcryptjs | | Pandas |
| React Router | REST APIs | | NumPy |

</div>

## System Architecture

```mermaid
flowchart TD
    A["Student"] --> B["React Frontend"]
    B --> C["Node.js + Express API"]
    C --> D[("MongoDB Atlas")]
    C --> E["Authentication & Session Management"]
    C --> F["Study Analytics API"]
    G["Python FastAPI ML Service"] --> H["Random Forest Model"]
    H --> I["Completion Prediction"]
    F --> B
    I --> G
```

## Project Structure

```text
StudyFlow-AI-Smart-Planner/
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── ...
│   └── package.json
│
├── server/                  # Node.js + Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── ...
│
├── ml-service/              # Python ML prototype
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── docs/                    # Project documentation
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx
│   ├── StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf
│   ├── StudyFlow_Postman_API_Testing_and_Evidence_Documentation (1).pdf
│   └── StudyFlow_Postman_Collection.json
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve user sessions |
| GET | `/api/sessions/:id` | Retrieve a specific session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |
| GET | `/api/ai/analytics` | Retrieve study analytics |
| POST | `/api/v1/predict/completion` | ML completion prediction |

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git
cd StudyFlow-AI-Smart-Planner
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create your local `.env` file using the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Configure the ML service

Open another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the service using the FastAPI application entry point configured in the project:

```bash
uvicorn app.main:app --reload
```

The ML API documentation is available at `/docs` when the service is running.

*Keep actual environment files and secrets out of GitHub. Use `.env.example` files containing placeholders for configuration guidance.*

## Testing & Verification

The following application flows have been verified:

- Backend health endpoint.
- User login and JWT authentication.
- Authenticated study session retrieval.
- Study session creation and persistence.
- Study session update.
- Study session deletion.
- AI analytics endpoint.
- ML prediction endpoint through Swagger.

The Postman collection includes additional validation scenarios. Not all negative test scenarios have been individually verified.

## Project Documentation

All project documents are available in the `docs/` folder.

| Resource | Document |
|---|---|
| Project Report | [View PDF](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| Project Presentation | [View PPTX](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| MongoDB Documentation | [View PDF](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| Postman API Documentation | [View PDF](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| Postman Collection | [View JSON](docs/StudyFlow_Postman_Collection.json) |

## Deployment

The following are the previously used deployment addresses. The deployed services need to be updated to reflect the latest repository version.

| Service | Deployment |
|---|---|
| Frontend | [StudyFlow Web Application](https://study-flow-red-eta.vercel.app/) |
| Backend | [StudyFlow Backend API](https://studyflow-backend-qnxc.onrender.com/) |
| ML Service | [StudyFlow ML Service](https://studyflow-ml-service.onrender.com/) |
| ML API Documentation | [Swagger UI](https://studyflow-ml-service.onrender.com/docs) |

## Developer Portfolio

<div align="center">

### Designed & Developed by K. Reshmitha

**B.Tech – Artificial Intelligence & Data Science**

Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Developer

<br/>

[![Portfolio Repository](https://img.shields.io/badge/PROFESSIONAL%20PORTFOLIO-Explore-6C63FF?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kukatireshmitha986-create/Kukati-Reshmitha-Professional-Portfolio)

[![GitHub](https://img.shields.io/badge/GITHUB-Profile-181717?style=for-the-badge&logo=github)](https://github.com/kukatireshmitha986-create)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/kukati-reshmitha-724686335)

</div>

## Future Enhancements

- Integrate the ML prediction service into the main application.
- Train and evaluate the prediction model using real study activity data.
- Add intelligent personalized study scheduling.
- Implement automated reminders and notifications.
- Enhance predictive analytics and learning recommendations.

---

<div align="center">

### STUDYFLOW

**A smarter way to plan, track, and improve your learning journey.**

Built with dedication by **K. Reshmitha**

[Back to Top](#studyflow)

</div>
