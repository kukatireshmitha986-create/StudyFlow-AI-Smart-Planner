# ✨ StudyFlow – AI-Powered Smart Study Planner

<p align="center">
  <img src="https://img.shields.io/badge/StudyFlow-Smart%20Learning%20Platform-2563EB?style=for-the-badge" alt="StudyFlow">
  <img src="https://img.shields.io/badge/Full%20Stack-MERN-16A34A?style=for-the-badge" alt="Full Stack">
  <img src="https://img.shields.io/badge/API%20Testing-16%2F16%20PASSED-059669?style=for-the-badge" alt="API Testing">
</p>

<p align="center">
  <strong>Plan Smarter. Study Better. Achieve More.</strong>
  <br/>
  An intelligent study management platform designed to help students organize learning, track progress, and build productive study habits.
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/login">🚀 Live Application</a> •
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner">💻 Source Code</a> •
  <a href="https://studyflow-ml-service.onrender.com/docs">📘 ML API Documentation</a>
</p>

---

## 🌟 About the Project

**StudyFlow** is a full-stack, AI-powered smart study planner developed to make student learning more organized, measurable, and productive.

It provides a centralized platform where students can plan study sessions, manage academic tasks, monitor learning progress, analyze subject-wise performance, and access personalized study guidance.

The project combines the MERN stack with a separate Python-based machine learning service to explore intelligent study management and predictive analytics.

<details>
<summary><strong>🎯 Why StudyFlow?</strong></summary>

Students often face challenges such as:

- Unorganized study schedules.
- Difficulty tracking completed and pending work.
- Inconsistent study habits.
- Limited visibility into learning progress.
- Difficulty identifying subjects requiring more attention.

StudyFlow addresses these challenges through structured planning, progress tracking, analytics, and productivity tools.

</details>

## 🖥️ Live Application

| Component | Access |
|---|---|
| 🌐 Frontend Application | [Open StudyFlow](https://study-flow-red-eta.vercel.app/login) |
| ⚙️ Backend API | [Backend Service](https://studyflow-backend-qnxc.onrender.com) |
| 🤖 Machine Learning Service | [ML Service](https://studyflow-ml-service.onrender.com) |
| 📖 ML Swagger Documentation | [Explore API](https://studyflow-ml-service.onrender.com/docs) |

*The deployment URLs are provided for reference. The live services should be checked after redeployment to ensure they reflect the latest repository version.*

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Secure Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes
- User-specific data access

</td>
<td width="50%">

### 📅 Smart Study Planner
- Create study sessions
- Edit and delete sessions
- Manage subjects and topics
- Set study dates and durations
- Configure reminders
- Track session completion

</td>
</tr>
<tr>
<td width="50%">

### 📊 Study Analytics
- Study progress overview
- Completed and pending sessions
- Subject-wise analytics
- Study duration tracking
- Visual progress reports

</td>
<td width="50%">

### 🤖 AI Study Assistant
- Daily study planning guidance
- Progress analysis
- Consistency recommendations
- Pending work suggestions
- Personalized rule-based insights

</td>
</tr>
<tr>
<td width="50%">

### 🎯 Productivity Tools
- Focus mode
- Study notes
- Revision planning
- Quizzes
- Challenges and achievements
- Notifications

</td>
<td width="50%">

### 🧠 Experimental ML Service
- Python-based prediction API
- FastAPI integration
- Study completion prediction endpoint
- Scikit-learn based ML components

</td>
</tr>
</table>

**AI implementation note:** The current AI Study Assistant provides predefined, rule-based study guidance. The separate ML service is experimental and is not claimed to be fully integrated into the main application.

## 🛠️ Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,nodejs,express,mongodb,python,fastapi,sklearn,html,css,git,github,vscode" alt="Technology Stack"/>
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
| Tools | Git, GitHub, VS Code |
| Deployment | Vercel, Render |

## 🏗️ System Architecture

```mermaid
flowchart TB
    A["👩‍🎓 Student"] --> B["React + Vite Frontend"]
    B --> C["Node.js + Express Backend"]
    C --> D["JWT Authentication"]
    C --> E["Mongoose ODM"]
    E --> F[("MongoDB Atlas")]
    C --> G["Study Sessions & Analytics"]
    B -.-> H["Separate ML Service"]
    H --> I["Python + FastAPI"]
    I --> J["Scikit-learn Prediction API"]
```

The architecture separates the main application from the experimental machine learning service.

## 🗄️ Database Design

StudyFlow uses **MongoDB Atlas** for persistent data storage and Mongoose for schema modeling.

**Database name:** `test`

| Collection | Description |
|---|---|
| `users` | Stores registered user information and authentication-related data. |
| `studysessions` | Stores study sessions, subjects, topics, schedules, durations, reminders, statuses, and user references. |

### Study Session Model

The study session model includes:

- Subject
- Topic
- Study date
- Duration in minutes
- Reminder time
- Completion status
- Associated user reference

User-specific authorization helps ensure that students can manage only their own study sessions.

## 🔒 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API endpoints.
- User-specific resource authorization.
- Request validation.
- Invalid-token and unauthorized-access handling.
- Environment variables for sensitive configuration.

**Security practice:** Real `.env` files, credentials, database connection strings, and JWT secrets must never be committed to GitHub.

## 🧪 API Testing – Postman

The backend API was tested using Postman.

<p align="center">
  <img src="https://img.shields.io/badge/Test%20Cases-16%2F16%20PASSED-16A34A?style=for-the-badge" alt="16 out of 16 API tests passed"/>
  <img src="https://img.shields.io/badge/Pass%20Rate-100%25-059669?style=for-the-badge" alt="100 percent pass rate"/>
</p>

<details>
<summary><strong>View all 16 tested API scenarios</strong></summary>

| No. | API Test Case | Status |
|---:|---|---|
| 01 | Register User | ✅ PASSED |
| 02 | Login User | ✅ PASSED |
| 03 | Get All Study Sessions | ✅ PASSED |
| 04 | Create Study Session | ✅ PASSED |
| 05 | Get Session by ID | ✅ PASSED |
| 06 | Update Study Session | ✅ PASSED |
| 07 | Delete Study Session | ✅ PASSED |
| 08 | Verify Deletion | ✅ PASSED |
| 09 | Unauthorized Access | ✅ PASSED |
| 10 | Invalid JWT | ✅ PASSED |
| 11 | Missing Topic | ✅ PASSED |
| 12 | Invalid Duration | ✅ PASSED |
| 13 | Invalid Reminder Time | ✅ PASSED |
| 14 | Invalid Status | ✅ PASSED |
| 15 | Invalid Session ID | ✅ PASSED |
| 16 | Get AI Analytics | ✅ PASSED |

</details>

### Testing Summary

| Category | Passed | Total |
|---|---:|---:|
| Authentication | 2 | 2 |
| Study Session Operations | 6 | 6 |
| Security Testing | 2 | 2 |
| Input Validation | 5 | 5 |
| AI Analytics | 1 | 1 |
| **Overall** | **16** | **16** |

<details>
<summary><strong>Testing details</strong></summary>

Testing covered authentication, study session CRUD operations, authorization, input validation, and AI analytics.

**Final result: 16/16 test cases passed.**

</details>

## 📂 Project Structure

```text
StudyFlow-AI-Smart-Planner/
│
├── client/                 # React + Vite frontend
│   ├── public/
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
├── docs/                   # Academic project documentation
│   ├── StudyFlow_Project_Report.pdf
│   ├── StudyFlow_Project_Presentation.pptx
│   ├── StudyFlow_MongoDB_Documentation.docx
│   └── StudyFlow_Postman_API_Documentation.docx
│
├── .gitignore
└── README.md
```

*This is an illustrative structure. Retain the actual directory and file names from the repository.*

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Python 3.11 or compatible version
- MongoDB Atlas account or MongoDB connection
- Git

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

Configure your MongoDB connection string, JWT secret, and port.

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

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the service using the actual application entry point. For example, if it is `app.main:app`:

```bash
uvicorn app.main:app --reload
```

The FastAPI interactive documentation is available at `/docs` while the service is running.

## 📚 Project Documentation

All academic project documents are organized in the [`docs/`](docs/) directory.

| **Document** | **Format** | **Access** |
|---|---|---|
| 📄 Project Report | PDF | [View Report](docs/StudyFlow_Project_Report.pdf) |
| 📊 Project Presentation | PPTX | [Download PPT](docs/StudyFlow_Project_Presentation.pptx) |
| 🗄️ MongoDB Documentation | PDF | [View PDF](docs/StudyFlow_MongoDB_Documentation.pdf) |
| 🧪 Postman API Testing Documentation | PDF | [View PDF](docs/StudyFlow_Postman_API_Documentation.pdf) |

**Repository:** [StudyFlow – AI-Powered Smart Study Planner](https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner)

## 🔮 Future Enhancements

- Full integration of the trained ML model with the main application.
- Improved study completion prediction using real-world study activity.
- More advanced personalized study recommendations.
- Enhanced reminder and notification functionality.
- Expanded analytics and reporting.
- Additional automated and performance testing.
- More intelligent learning and productivity features.

## 👩‍💻 Developer

<p align="center">
  <strong>Kukati Reshmitha</strong>
  <br/>
  B.Tech – Artificial Intelligence and Data Science
  <br/>
  Prathyusha Engineering College | 2024–2028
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
  <strong>📚 StudyFlow – Plan Smarter. Study Better. Grow Consistently.</strong>
  <br/>
  Built with dedication to make learning more organized and productive.
</p>
