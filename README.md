# ✦ STUDYFLOW
### AI-POWERED SMART STUDY PLANNER

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-FULL%20STACK%20WEB%20APPLICATION-7C3AED?style=for-the-badge" />
  <img src="https://img.shields.io/badge/DOMAIN-EDTECH-0891B2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/STATUS-ACTIVE-16A34A?style=for-the-badge" />
</p>

<p align="center">
  <strong>Plan with purpose. Track your progress. Learn smarter.</strong>
</p>

<p align="center">
  A modern study management platform that brings together personalized study planning, progress analytics, secure session management, and experimental machine learning-based completion prediction.
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/">🚀 LIVE APPLICATION</a> &nbsp; • &nbsp;
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner">💻 SOURCE CODE</a> &nbsp; • &nbsp;
  <a href="https://studyflow-ml-service.onrender.com/docs">🧠 ML API</a>
</p>

---

## ◈ THE PROJECT

Studying effectively is not just about spending more hours learning. It is about planning intelligently, maintaining consistency, and understanding progress.

**StudyFlow** is a full-stack smart study planner designed to help students organize their academic schedules and manage their learning journey through a unified digital workspace.

It combines a React-based interface, secure REST APIs, MongoDB data management, interactive study analytics, rule-based study assistance, and a separate experimental machine learning service.

The goal is simple: transform everyday study planning into a more structured, measurable, and organized experience.

## ✦ PRODUCT HIGHLIGHTS

<table>
<tr>
<td width="50%" valign="top">

### 🔐 Secure Authentication

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes and API endpoints
- User-specific data access

</td>
<td width="50%" valign="top">

### 📚 Smart Study Planner

- Create and manage study sessions
- Organize subjects and topics
- Schedule study dates and durations
- Set reminder times
- Track pending and completed work

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Study Analytics

- Overall study progress
- Completion rate analysis
- Subject-wise performance insights
- Planned vs completed study duration
- Improvement recommendations

</td>
<td width="50%" valign="top">

### 🤖 AI Study Assistant

- Rule-based study guidance
- Quick study-planning prompts
- Progress-based recommendations
- Consistency improvement suggestions
- Pending-work guidance

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧠 ML Prediction Prototype

- Random Forest classification
- Study completion probability estimation
- Feature-based prediction
- Independent FastAPI service
- Experimental model implementation

</td>
<td width="50%" valign="top">

### ⚙️ Modular Workspace

- Dashboard and reports
- Personal notes and revision
- Focus interface
- Quizzes and challenges
- Profile and settings

</td>
</tr>
</table>

<sub>Technical clarification: The current AI Assistant uses predefined, rule-based guidance rather than a generative AI model. The ML prediction service is a separate experimental prototype trained using synthetic data and is not integrated into the main application workflow.</sub>

---

## ◈ TECHNOLOGY ECOSYSTEM

<p align="center">
  <strong>FRONTEND</strong>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css" />
</p>

<p align="center">
  <strong>BACKEND & DATABASE</strong>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" />
</p>

<p align="center">
  <strong>MACHINE LEARNING & TOOLS</strong>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,fastapi,sklearn,git,github,postman,vscode" />
</p>

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js, Vite | User interface and application experience |
| Programming | JavaScript | Frontend and backend logic |
| Styling | CSS | Responsive application design |
| Backend | Node.js, Express.js | REST API and business logic |
| Database | MongoDB Atlas, Mongoose | Data storage and schema validation |
| Security | JWT, bcryptjs | Authentication and password protection |
| ML | Python, Pandas, NumPy | Data processing |
| ML Algorithm | Scikit-learn | Random Forest classification |
| ML API | FastAPI, Uvicorn | Prediction service |
| API Testing | Postman | Endpoint testing and validation |
| Version Control | Git, GitHub | Source code management |
| Deployment | Vercel, Render | Application hosting |

---

## ◈ SYSTEM ARCHITECTURE

StudyFlow uses a modular full-stack architecture with an independent machine learning prototype.

```mermaid
flowchart TB
    U([Student / User])
    U --> FE[React + Vite Frontend]
    FE --> AUTH[JWT Authentication]
    AUTH --> API[Node.js + Express REST API]
    API --> DB[(MongoDB Atlas)]
    API --> AN[Study Analytics]
    API --> AI[Rule-Based Study Assistant]

    subgraph Experimental ML Service
        ML[FastAPI Service]
        ML --> RF[Random Forest Classifier]
        RF --> P[Completion Prediction]
    end

    ML -. Separate Service .-> FE
```

**Architecture principles**
- Separation of frontend and backend responsibilities.
- RESTful API-based communication.
- Protected endpoints for authenticated users.
- User-specific database queries.
- Independent experimental ML service.

---

## ◈ CORE APPLICATION MODULES

| Module | Implementation |
|---|---|
| Authentication | Registration, login, JWT authorization |
| Dashboard | Study progress overview |
| Study Planner | CRUD operations for study sessions |
| Analytics | Study statistics and insights |
| AI Assistant | Rule-based recommendations |
| Notes | Personal study notes |
| Focus | Study focus interface |
| Revision | Revision planning |
| Quizzes | Quiz-related interface |
| Reports | Study progress reports |
| Achievements | Study milestones |
| Challenges | Study consistency challenges |
| Profile | User profile management |
| Settings | Application preferences |

---

## ◈ REST API ENGINE

The backend provides REST endpoints for authentication, study session management, and analytics.

### Authentication

| HTTP | Endpoint | Function |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Authenticate user |

### Study Sessions

| HTTP | Endpoint | Function |
|---|---|---|
| POST | `/api/sessions` | Create session |
| GET | `/api/sessions` | Get user's sessions |
| GET | `/api/sessions/:id` | Get a specific session |
| PUT | `/api/sessions/:id` | Update session |
| DELETE | `/api/sessions/:id` | Delete session |

### Analytics

| HTTP | Endpoint | Function |
|---|---|---|
| GET | `/api/ai/analytics` | Retrieve study analytics |

### Experimental ML Prediction

| HTTP | Endpoint | Function |
|---|---|---|
| POST | `/api/v1/predict/completion` | Estimate study completion probability |

**API Documentation:** [Explore ML Swagger UI](https://studyflow-ml-service.onrender.com/docs)

---

## ◈ DATABASE DESIGN

MongoDB is used to maintain user and study-session information.

**USER**

| Field | Description |
|---|---|
| name | User name |
| email | User email |
| password | Bcrypt-hashed password |
| timestamps | Creation and update timestamps |

**STUDY SESSION**

| Field | Description |
|---|---|
| subject | Study subject |
| topic | Topic to study |
| studyDate | Scheduled date |
| duration | Planned duration in minutes |
| reminderTime | Reminder time |
| status | Pending / Completed |
| user | Associated user reference |
| timestamps | Creation and update timestamps |

**Data protection:** Study session operations are protected by authentication and scoped to the currently authenticated user.

---

## ◈ MACHINE LEARNING EXPERIMENT

The project includes an independent ML service exploring the possibility of estimating study completion probability.

**Model:** Random Forest Classifier

**Input features include:**
- Subject
- Planned study duration
- Completed sessions
- Total sessions
- Completion rate
- Average study duration
- Overdue sessions

**Prediction endpoint:**

`POST /api/v1/predict/completion`

**Implementation stack:** Python • Pandas • NumPy • Scikit-learn • FastAPI • Joblib

> The current prototype uses synthetic training data. Its prediction output is experimental and should not be interpreted as validated real-world model accuracy or a production-ready prediction. The service is currently separate from the main application workflow.

---

## ◈ QUALITY ASSURANCE & API TESTING

API workflows were tested using Postman.

| Test Area | Verified Workflow |
|---|---|
| Backend | Health check |
| Authentication | Login and JWT response |
| Session Management | Create and retrieve sessions |
| Data Persistence | Verify stored session |
| Session Updates | Modify session and completion status |
| Session Deletion | Delete session |
| Analytics | Retrieve analytics response |
| ML Service | Prediction endpoint HTTP 200 response |

Additional validation and authorization scenarios are included in the Postman collection.

**Testing resources:**
- [Postman Collection](docs/StudyFlow_Postman_Collection.json)
- [Postman Testing & Evidence PDF](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf)

---

## ◈ PROJECT STRUCTURE

```text
StudyFlow-AI-Smart-Planner/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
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

## ◈ LOCAL DEVELOPMENT

### Prerequisites

- Node.js and npm
- Python 3.11+
- MongoDB Atlas or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git
cd StudyFlow-AI-Smart-Planner
```

### 2. Start the backend

```bash
cd server
npm install
npm run dev
```

Configure your local `.env` using the available `.env.example` template.

### 3. Start the frontend

In a separate terminal:

```bash
cd client
npm install
npm run dev
```

Configure the frontend API URL using its `.env.example` template.

### 4. Start the ML service

In another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the service:

```bash
uvicorn app.main:app --reload
```

Access the API documentation at `http://127.0.0.1:8000/docs`.

<sub>Note: The ML prediction endpoint requires a trained model artifact. Train and save the model before expecting successful prediction responses.</sub>

---

## ◈ LIVE DEPLOYMENT

| Service | Platform | Deployment |
|---|---|---|
| Frontend | Vercel | [Open StudyFlow](https://study-flow-red-eta.vercel.app/) |
| Backend | Render | [Backend Service](https://studyflow-backend-qnxc.onrender.com/) |
| ML Service | Render | [Swagger Documentation](https://studyflow-ml-service.onrender.com/docs) |

<sub>These are the previously configured deployment addresses. Verify and redeploy the latest source code before treating them as the final live release.</sub>

---

## ◈ PROJECT DOCUMENTATION

Complete academic and technical documentation is available below.

| Resource | Format | Access |
|---|---|---|
| Final Project Report | PDF | [📄 View Report](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| Final Project Presentation | PPTX | [📊 View Presentation](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| MongoDB Database Documentation | PDF | [🗄️ View Documentation](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| Postman API Testing & Evidence | PDF | [🧪 View Documentation](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| Postman Collection | JSON | [🔗 View Collection](docs/StudyFlow_Postman_Collection.json) |

---

## ◈ FUTURE ROADMAP

- [ ] Integrate the ML prediction service with the main application.
- [ ] Train and validate the model using suitable real-world study data.
- [ ] Develop adaptive study scheduling.
- [ ] Introduce intelligent revision recommendations.
- [ ] Add external notification integrations.
- [ ] Expand personalized study analytics.
- [ ] Explore generative AI-based study assistance.

---

## ◈ WHAT THIS PROJECT DEMONSTRATES

Through StudyFlow, I gained hands-on experience in:

- Full-stack web application development.
- REST API design and implementation.
- Authentication and authorization.
- MongoDB schema design and data validation.
- React component-based application development.
- API testing and debugging with Postman.
- Python-based machine learning experimentation.
- Modular backend and service architecture.
- Git-based source code management.
- Application deployment workflows.

---

## ◈ ABOUT THE DEVELOPER

<p align="center">
  <strong>K. RESHMITHA</strong><br/>
  B.Tech – Artificial Intelligence and Data Science<br/>
  Prathyusha Engineering College
</p>

<p align="center">
  Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Developer
</p>

<p align="center">
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />
  </a>
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>

---

<p align="center">
  <strong>STUDYFLOW</strong><br/>
  <i>Build better habits. Make every study session count.</i>
</p>
