# ✦ STUDYFLOW

<h3 align="center">AI-POWERED SMART STUDY PLANNER</h3>

<p align="center">
  <em>Plan Smarter. Stay Consistent. Achieve More.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Full%20Stack-Application-7C3AED?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Domain-Education-0891B2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Machine%20Learning-Prototype-16A34A?style=for-the-badge" />
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/"><strong>🚀 LIVE DEMO</strong></a> &nbsp; | &nbsp;
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner"><strong>💻 SOURCE CODE</strong></a> &nbsp; | &nbsp;
  <a href="https://studyflow-ml-service.onrender.com/docs"><strong>🧠 ML API</strong></a>
</p>

---

## ◈ 01 — THE VISION

**What if students could manage their entire study journey in one intelligent workspace?**

StudyFlow is a full-stack study management platform designed to make academic planning more organized, measurable, and effective.

It combines secure authentication, personalized study scheduling, progress analytics, study recommendations, and an experimental machine learning prediction service.

Rather than simply maintaining a to-do list, StudyFlow helps students understand their study activity, manage their time, and build consistent learning habits.

---

## ◈ 02 — EXPERIENCE STUDYFLOW

<table>
<tr>
<td width="50%" valign="top">

### 🔐 Secure Access

- User registration and login
- JWT authentication
- Bcrypt password hashing
- Protected routes
- User-specific session management

</td>
<td width="50%" valign="top">

### 📚 Intelligent Planning

- Create and manage study sessions
- Subject and topic organization
- Study date and duration scheduling
- Reminder time configuration
- Pending and completed tracking

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Progress Intelligence

- Study activity overview
- Completion rate analytics
- Subject-wise insights
- Planned vs completed duration
- Improvement recommendations

</td>
<td width="50%" valign="top">

### 🤖 Study Assistance

- Rule-based study recommendations
- Quick planning prompts
- Progress-based guidance
- Consistency improvement suggestions
- Pending-work guidance

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧠 ML Experimentation

- Random Forest classification
- Completion probability estimation
- Study activity-based features
- Python prediction service
- FastAPI integration interface

</td>
<td width="50%" valign="top">

### ⚡ Learning Workspace

- Notes and revision
- Focus interface
- Quizzes and challenges
- Reports and achievements
- Profile and settings

</td>
</tr>
</table>

---

## ◈ 03 — TECHNOLOGY STACK

<p align="center">
  <strong>FRONTEND</strong><br/><br/>
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css" />
</p>

<p align="center">
  <strong>BACKEND & DATABASE</strong><br/><br/>
  <img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" />
</p>

<p align="center">
  <strong>MACHINE LEARNING & DEVELOPMENT TOOLS</strong><br/><br/>
  <img src="https://skillicons.dev/icons?i=python,fastapi,git,github,postman,vscode" />
</p>

| Technology | Application |
|---|---|
| React.js + Vite | Frontend development |
| JavaScript + CSS | Application logic and styling |
| Node.js + Express.js | Backend and REST APIs |
| MongoDB Atlas + Mongoose | Database and data modeling |
| JWT + bcryptjs | Authentication and security |
| Python + Pandas + NumPy | ML data processing |
| Scikit-learn | Random Forest model |
| FastAPI + Uvicorn | ML prediction API |
| Joblib | Model persistence |
| Postman | API testing |
| Git + GitHub | Version control |
| Vercel + Render | Deployment platforms |

---

## ◈ 04 — HOW IT WORKS

```mermaid
flowchart TD
    A([Student]) --> B[React Frontend]
    B --> C[JWT Authentication]
    C --> D[Node.js + Express API]
    D --> E[(MongoDB Atlas)]
    D --> F[Study Analytics]
    D --> G[Rule-Based Study Assistant]

    H[Separate ML Service] --> I[FastAPI]
    I --> J[Random Forest Classifier]
    J --> K[Completion Prediction]
```

**Architecture highlights**

- Modular frontend and backend.
- RESTful communication.
- Authenticated and user-scoped data access.
- MongoDB-based persistence.
- Separate experimental ML service.

---

## ◈ 05 — APPLICATION MODULES

| Module | What it does |
|---|---|
| Dashboard | Summarizes study activity |
| Study Planner | Manages study sessions |
| Analytics | Presents learning progress |
| AI Assistant | Provides rule-based study guidance |
| Notes | Maintains personal study notes |
| Focus | Provides a dedicated focus interface |
| Revision | Supports revision planning |
| Quizzes | Provides quiz-related functionality |
| Reports | Organizes progress reports |
| Achievements | Tracks milestones |
| Challenges | Supports study consistency |
| Profile & Settings | Manages account preferences |

---

## ◈ 06 — BACKEND API

**Authentication**

| Method | Endpoint |
|---|---|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |

**Study Sessions**

| Method | Endpoint |
|---|---|
| POST | `/api/sessions` |
| GET | `/api/sessions` |
| GET | `/api/sessions/:id` |
| PUT | `/api/sessions/:id` |
| DELETE | `/api/sessions/:id` |

**Analytics**

| Method | Endpoint |
|---|---|
| GET | `/api/ai/analytics` |

**Machine Learning**

| Method | Endpoint |
|---|---|
| POST | `/api/v1/predict/completion` |

[Explore ML API Swagger Documentation →](https://studyflow-ml-service.onrender.com/docs)

---

## ◈ 07 — DATABASE DESIGN

**User**

- `name`
- `email`
- `password`
- `timestamps`

**StudySession**

- `subject`
- `topic`
- `studyDate`
- `duration`
- `reminderTime`
- `status`
- `user`
- `timestamps`

MongoDB and Mongoose provide schema validation, persistence, and user-associated session records.

---

## ◈ 08 — MACHINE LEARNING EXPERIMENT

An independent machine learning prototype explores estimating the likelihood of completing planned study sessions.

| Component | Implementation |
|---|---|
| Algorithm | Random Forest Classifier |
| Language | Python |
| Libraries | Pandas, NumPy, Scikit-learn |
| API Framework | FastAPI |
| Prediction | Study completion probability |
| Features | Completion rate, duration, session activity, overdue sessions |

<blockquote>
<strong>Research and implementation note:</strong> The current model uses synthetic training data and is experimental. Its prediction output is not validated real-world accuracy. The ML service is separate from the main application workflow and is not a production-ready prediction system.
</blockquote>

---

## ◈ 09 — TESTING & VALIDATION

API testing was carried out using Postman.

<blockquote>
<strong>Verified core workflows</strong>
<ul>
<li>Backend health check</li>
<li>Login and JWT authentication</li>
<li>Study session creation and retrieval</li>
<li>Session persistence and updates</li>
<li>Completion status modification</li>
<li>Session deletion</li>
<li>Study analytics response</li>
<li>ML prediction endpoint HTTP 200 response</li>
</ul>
</blockquote>

Additional validation and authorization scenarios are included in the Postman collection.

---

## ◈ 10 — PROJECT STRUCTURE

```text
StudyFlow-AI-Smart-Planner/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── ml-service/
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── docs/
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf
│   ├── StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx
│   ├── StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf
│   ├── StudyFlow_Postman_API_Testing_and_Evidence_Documentation (1).pdf
│   └── StudyFlow_Postman_Collection.json
│
└── README.md
```

---

## ◈ 11 — RUN LOCALLY

**Prerequisites:** Node.js, npm, Python 3.11+, MongoDB, Git.

**Clone the project**

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git
cd StudyFlow-AI-Smart-Planner
```

**Backend**

```bash
cd server
npm install
npm run dev
```

Configure the local environment using the server `.env.example`.

**Frontend**

```bash
cd client
npm install
npm run dev
```

Configure the frontend API URL using its `.env.example`.

**Machine Learning Service**

```bash
cd ml-service
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install and run:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API documentation: `http://127.0.0.1:8000/docs`

*The ML prediction endpoint requires a trained and saved model artifact.*

---

## ◈ 12 — LIVE PROJECT

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/">
    <img src="https://img.shields.io/badge/OPEN-FRONTEND%20APPLICATION-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
</p>

| Service | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Open Application](https://study-flow-red-eta.vercel.app/) |
| Backend | Render | [Backend API](https://studyflow-backend-qnxc.onrender.com/) |
| ML Service | Render | [API Documentation](https://studyflow-ml-service.onrender.com/docs) |

*These are previously configured deployment addresses. Verify the latest deployment before presenting them as the final release.*

---

## ◈ 13 — DOCUMENTATION CENTER

| Document | Access |
|---|---|
| 📄 Project Report | [Open PDF](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| 📊 Project Presentation | [Open PPTX](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| 🗄️ MongoDB Documentation | [Open PDF](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| 🧪 Postman Testing Evidence | [Open PDF](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| 🔗 Postman Collection | [Open JSON](docs/StudyFlow_Postman_Collection.json) |

---

## ◈ 14 — FUTURE DIRECTIONS

- [ ] Integrate ML predictions into the main application.
- [ ] Train and validate the model using appropriate real-world data.
- [ ] Develop adaptive study schedules.
- [ ] Introduce intelligent revision recommendations.
- [ ] Add external notification services.
- [ ] Expand personalized analytics.
- [ ] Explore generative AI study assistance.

---

## ◈ 15 — DEVELOPER

<p align="center">
  <strong>K. RESHMITHA</strong><br/>
  B.Tech — Artificial Intelligence and Data Science<br/>
  Prathyusha Engineering College
</p>

<p align="center">
  <em>Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Developer</em>
</p>

<p align="center">
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LINKEDIN-Connect-0A66C2?style=for-the-badge&logo=linkedin" />
  </a>
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GITHUB-Follow-181717?style=for-the-badge&logo=github" />
  </a>
</p>

<p align="center">
  <strong>✦ STUDYFLOW</strong><br/>
  <em>Make every study session count.</em>
</p>
