 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&height=220&color=0:4338CA,50:7C3AED,100:0891B2&text=STUDYFLOW&fontSize=65&fontColor=ffffff&fontAlignY=45&desc=AI-Powered%20Smart%20Study%20Planner&descSize=20&descAlignY=68&animation=fadeIn" width="100%" alt="StudyFlow"/>

<br/>

### PLAN SMARTER · STUDY BETTER · ACHIEVE MORE

An intelligent study management platform to organize learning, track academic progress, and build productive study habits.

<br/>

<a href="https://study-flow-red-eta.vercel.app/login">
<img src="https://img.shields.io/badge/🚀_LIVE_APPLICATION-6D5DFB?style=for-the-badge" alt="Live application"/>
</a>
<a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner">
<img src="https://img.shields.io/badge/💻_SOURCE_CODE-24292F?style=for-the-badge&logo=github&logoColor=white" alt="Source code"/>
</a>
<a href="https://studyflow-ml-service.onrender.com/docs">
<img src="https://img.shields.io/badge/🤖_ML_API_DOCS-0891B2?style=for-the-badge" alt="ML API documentation"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"/>
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
<img src="https://img.shields.io/badge/Scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white"/>

<br/><br/>

**A smarter approach to planning, managing, and improving your learning journey.**

</div>

---

## 🌟 About StudyFlow

**StudyFlow – AI-Powered Smart Study Planner** is a full-stack web application developed to make student learning more organized, measurable, and productive.

It provides a centralized platform where students can plan study sessions, manage academic activities, monitor learning progress, analyze subject-wise performance, and access study guidance.

The project combines the MERN stack with a separate Python-based machine learning service to explore intelligent study management and predictive analytics.

<details>
<summary><strong>🎯 Why StudyFlow?</strong></summary>

Students often face challenges such as:

- Unorganized study schedules.
- Difficulty tracking completed and pending work.
- Inconsistent study habits.
- Limited visibility into learning progress.
- Difficulty identifying subjects that require more attention.

StudyFlow addresses these challenges through structured planning, session management, analytics, and productivity tools.

</details>

## 🖥️ Live Application

<div align="center">

| COMPONENT | ACCESS |
|:---|:---:|
| 🌐 Frontend Application | [Open StudyFlow ↗](https://study-flow-red-eta.vercel.app/login) |
| ⚙️ Backend API | [Backend Service ↗](https://studyflow-backend-qnxc.onrender.com) |
| 🤖 Machine Learning Service | [ML Service ↗](https://studyflow-ml-service.onrender.com) |
| 📘 ML Swagger Documentation | [Explore API ↗](https://studyflow-ml-service.onrender.com/docs) |

</div>

> **Deployment note:** These are the previously configured deployment URLs. The latest code changes must be redeployed before these links represent the final version of the project.

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🔐 Secure Authentication

- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- User-specific data access.

</td>
<td width="50%" valign="top">

### 📅 Smart Study Planner

- Create study sessions.
- Edit and delete sessions.
- Organize subjects and topics.
- Set study dates and durations.
- Configure reminder times.
- Track session completion.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Study Analytics

- Study progress overview.
- Completed and pending sessions.
- Subject-wise analytics.
- Study duration tracking.
- Visual progress reports.
- Improvement recommendations.

</td>
<td width="50%" valign="top">

### 🤖 AI Study Assistant

- Daily study planning guidance.
- Progress analysis.
- Study consistency recommendations.
- Pending work suggestions.
- Rule-based study insights.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎯 Productivity Tools

- Focus mode.
- Study notes.
- Revision planning.
- Quizzes.
- Challenges and achievements.
- Notifications.

</td>
<td width="50%" valign="top">

### 🧠 Experimental ML Service

- Python-based prediction API.
- FastAPI service.
- Study completion prediction.
- Scikit-learn model components.
- Structured prediction inputs.

</td>
</tr>
</table>

> **AI implementation note:** The current AI Study Assistant provides predefined, rule-based study guidance. The separate ML service is an experimental prototype trained using synthetic data. It is not integrated into the main application workflow. Prediction probability must not be interpreted as model accuracy.

## 🛠️ Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,vite,js,html,css" alt="Frontend technology icons"/>

### Backend & Database

<img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" alt="Backend technology icons"/>

### Machine Learning & Development Tools

<img src="https://skillicons.dev/icons?i=python,fastapi,git,github,vscode" alt="Development technology icons"/>

</div>

| Layer | Technologies |
|:---|:---|
| Frontend | React.js, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Machine Learning | Python, Pandas, NumPy, Scikit-learn, Joblib |
| ML API | FastAPI |
| API Testing | Postman |
| Development Tools | Git, GitHub, VS Code |
| Deployment | Vercel, Render |

## 🏗️ System Architecture

```mermaid
flowchart TB
    A["👩‍🎓 Student"] --> B["React + Vite Frontend"]
    B --> C["Node.js + Express Backend"]
    C --> D["JWT Authentication"]
    C --> E["Study Session Management"]
    E --> F[("MongoDB Atlas")]
    C --> G["Study Analytics API"]
    G --> B
    B -. "Separate experimental service" .-> H["Python FastAPI ML Service"]
    H --> I["Random Forest Model"]
    I --> J["Completion Prediction"]
```

The main application handles authentication, study session management, database operations, and analytics. The experimental machine learning service operates independently.

## 🗄️ Database Design

StudyFlow uses **MongoDB Atlas** for persistent storage and Mongoose for schema modeling.

**Database name:** `test`

| Collection | Description |
|:---|:---|
| `users` | Stores registered user information and authentication-related data. |
| `studysessions` | Stores study sessions, subjects, topics, schedules, durations, reminders, statuses, and user references. |

### Study Session Model

The StudySession schema includes:

- Subject
- Topic
- Study date
- Duration in minutes
- Reminder time
- Completion status
- Associated user reference

User-specific authorization ensures that authenticated users can access and manage only their own study sessions.

## 🔒 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API endpoints.
- User-specific resource authorization.
- Request and schema validation.
- Unauthorized-access and invalid-token handling.
- Environment variables for sensitive configuration.

**Security practice:** Real `.env` files, credentials, database connection strings, and JWT secrets must never be committed to GitHub. Use placeholder-only `.env.example` files where required.

## 🧪 API Testing – Postman

The backend API has been tested using Postman.

### Verified workflows

| No. | Test Scenario | Verification |
|:---:|:---|:---:|
| 01 | Backend health check | ✅ Verified |
| 02 | User login and JWT authentication | ✅ Verified |
| 03 | Authenticated session retrieval | ✅ Verified |
| 04 | Create study session | ✅ Verified |
| 05 | Retrieve persisted session | ✅ Verified |
| 06 | Update study session | ✅ Verified |
| 07 | Delete study session | ✅ Verified |
| 08 | AI analytics endpoint | ✅ Verified |
| 09 | ML prediction endpoint through Swagger | ✅ Verified |

<details>
<summary><strong>Additional Postman validation scenarios</strong></summary>

The Postman collection also includes scenarios for:

- Unauthorized access.
- Invalid JWT.
- Missing topic.
- Invalid duration.
- Invalid reminder time.
- Invalid session status.
- Invalid session ID.

These additional scenarios should only be reported as passed after their individual execution and verification.

</details>

**Testing note:** This section reports the workflows that have been verified. It does not claim that all 16 test cases have passed.

## 📂 Project Structure

```text
StudyFlow-AI-Smart-Planner/
│
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── assets/
│
├── server/                 # Node.js + Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── docs/
│
├── ml-service/             # Separate Python ML service
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── docs/                   # Academic documentation
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx
│   ├── StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf
│   ├── StudyFlow_Postman_API_Testing_and_Evidence_Documentation (1).pdf
│   └── StudyFlow_Postman_Collection.json
│
├── .gitignore
└── README.md
```

*The structure above highlights the main project directories. Some implementation files and folders are omitted for readability.*

## 🚀 Getting Started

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

### 2. Start the Backend

```bash
cd server
npm install
```

Create a local `.env` file using the variables required by the backend configuration and `.env.example`, if available.

Configure the MongoDB connection string, JWT secret, and server port.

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

Activate the virtual environment in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the service using the actual FastAPI application entry point. For example, if the application is `app.main:app`:

```bash
uvicorn app.main:app --reload
```

FastAPI interactive documentation is available at `/docs` while the service is running.

## 📚 Project Documentation

All academic and technical documents are organized in the `docs/` directory.

<div align="center">

| DOCUMENT | FORMAT | ACCESS |
|:---|:---:|:---:|
| 📄 Final Project Report | PDF | [View Report ↗](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| 📊 Final Project Presentation | PPTX | [View Presentation ↗](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| 🗄️ MongoDB Database Documentation | PDF | [View Documentation ↗](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| 🧪 Postman API Testing Documentation | PDF | [View Documentation ↗](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| 📬 Postman API Collection | JSON | [View Collection ↗](docs/StudyFlow_Postman_Collection.json) |

</div>

## 🔮 Future Enhancements

- Integrate the ML prediction service into the main application.
- Improve prediction model training and evaluation using real-world study activity.
- Develop intelligent personalized study scheduling.
- Enhance reminder and notification functionality.
- Expand analytics and reporting capabilities.
- Add additional automated and performance testing.
- Improve personalized learning recommendations.

---

## 👩‍💻 Developer

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=4&color=0:4338CA,50:7C3AED,100:0891B2" width="75%" alt="Divider"/>

### K. Reshmitha

**B.Tech – Artificial Intelligence and Data Science**

Prathyusha Engineering College · 2024–2028

*Aspiring Data Analyst | AI & ML Enthusiast | Developer*

<br/>

<a href="https://github.com/kukatireshmitha986-create/Kukati-Reshmitha-Professional-Portfolio">
<img src="https://img.shields.io/badge/🌐_EXPLORE_MY_PROFESSIONAL_PORTFOLIO-6D5DFB?style=for-the-badge" alt="Professional portfolio"/>
</a>

<br/><br/>

<a href="https://github.com/kukatireshmitha986-create">
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub profile"/>
</a>
<a href="https://linkedin.com/in/kukati-reshmitha-724686335">
<img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn profile"/>
</a>

<br/><br/>

**[Explore My GitHub Projects →](https://github.com/kukatireshmitha986-create)**

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=130&section=footer&color=0:4338CA,50:7C3AED,100:0891B2" width="100%" alt="Footer"/>

### STUDYFLOW

**Plan Smarter. Study Better. Grow Consistently.**

*Built with dedication by K. Reshmitha.*

</div>
