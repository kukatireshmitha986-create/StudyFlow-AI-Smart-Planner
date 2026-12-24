 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&height=230&color=0:6C63FF,50:8B5CF6,100:06B6D4&text=STUDYFLOW&fontSize=65&fontColor=ffffff&fontAlignY=45&desc=AI-Powered%20Smart%20Study%20Planner&descSize=19&descAlignY=65&animation=fadeIn" width="100%" alt="StudyFlow banner"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=600&size=22&pause=1000&color=8B5CF6&center=true&vCenter=true&width=650&lines=Plan+Smarter.+Study+Better.;Turn+Study+Goals+Into+Achievements.;Your+Learning+Journey%2C+Organized." alt="Animated tagline"/>

<br/>

**A smarter way to plan, track, and improve your learning journey.**

<br/>

<a href="https://study-flow-red-eta.vercel.app/login"><img src="https://img.shields.io/badge/OPEN%20LIVE%20APPLICATION-6C63FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Live application"/></a>
<a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner"><img src="https://img.shields.io/badge/VIEW%20SOURCE%20CODE-181717?style=for-the-badge&logo=github&logoColor=white" alt="Source code"/></a>

<br/><br/>

<img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"/>
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
<img src="https://img.shields.io/badge/Scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white"/>

</div>

---

## ✦ Welcome to StudyFlow

**StudyFlow** is a full-stack AI-powered study planner built to make learning more organized, productive, and measurable.

It brings study planning, session management, progress analytics, productivity tools, and experimental machine learning capabilities together in one platform.

Instead of simply maintaining a to-do list, StudyFlow helps students understand their study patterns and manage their learning journey.

<div align="center">

| PLAN | TRACK | IMPROVE |
|:---:|:---:|:---:|
| Organize study sessions | Monitor learning progress | Build better study habits |
| <img src="https://img.shields.io/badge/SMART-PLANNING-6C63FF?style=for-the-badge"/> | <img src="https://img.shields.io/badge/PROGRESS-ANALYTICS-06B6D4?style=for-the-badge"/> | <img src="https://img.shields.io/badge/STUDY-INSIGHTS-10B981?style=for-the-badge"/> |

</div>

## ✦ Explore the Platform

<details open>
<summary><b>01 — Smart Study Planner</b></summary>

- Create, edit, view, and delete study sessions.
- Organize subjects and topics.
- Schedule study dates and durations.
- Configure reminder times.
- Track Pending and Completed sessions.
- Access personal study records securely.

</details>

<details>
<summary><b>02 — Analytics & Reports</b></summary>

- Study completion rate.
- Completed and pending session overview.
- Subject-wise study analytics.
- Study duration analysis.
- Progress visualization and improvement areas.

</details>

<details>
<summary><b>03 — AI Study Assistant</b></summary>

- Daily study planning guidance.
- Progress analysis.
- Study consistency recommendations.
- Pending work suggestions.
- Rule-based study insights.

</details>

<details>
<summary><b>04 — Productivity Workspace</b></summary>

- Focus mode.
- Study notes.
- Revision planning.
- Quizzes.
- Challenges and achievements.
- Notifications and additional study tools.

</details>

<details>
<summary><b>05 — Experimental Machine Learning</b></summary>

- Separate Python-based FastAPI service.
- Study completion prediction endpoint.
- Scikit-learn prediction components.
- Structured study-related prediction inputs.

**Technical note:** The AI Assistant currently uses predefined rule-based guidance. The ML service is a separate experimental prototype trained with synthetic data and is not integrated into the main application. Prediction outputs are not verified production model accuracy.

</details>

## ✦ Technology Behind StudyFlow

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,vite,js,html,css" alt="Frontend technologies"/>

### Backend & Database

<img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" alt="Backend technologies"/>

### AI, Machine Learning & Tools

<img src="https://skillicons.dev/icons?i=python,fastapi,sklearn,git,github,vscode" alt="ML and development tools"/>

</div>

## ✦ How the System Works

```mermaid
flowchart TD
    A(["Student"]) --> B["React Frontend"]
    B --> C["Node.js + Express API"]
    C --> D["JWT Authentication"]
    C --> E["Study Session Management"]
    E --> F[("MongoDB Atlas")]
    C --> G["Study Analytics"]
    B -.-> H["Separate ML Service"]
    H --> I["Python + FastAPI"]
    I --> J["Random Forest Prediction"]
    G --> B
```

The main application manages authentication, study sessions, database operations, and analytics. The experimental machine learning service runs independently.

## ✦ API Highlights

| Method | Endpoint | Function |
|:---:|---|---|
| `POST` | `/api/auth/register` | User registration |
| `POST` | `/api/auth/login` | User login |
| `POST` | `/api/sessions` | Create study session |
| `GET` | `/api/sessions` | Retrieve study sessions |
| `GET` | `/api/sessions/:id` | Retrieve a session |
| `PUT` | `/api/sessions/:id` | Update a session |
| `DELETE` | `/api/sessions/:id` | Delete a session |
| `GET` | `/api/ai/analytics` | Study analytics |
| `POST` | `/api/v1/predict/completion` | ML prediction |

## ✦ Project Architecture

```text
StudyFlow-AI-Smart-Planner/
│
├── client/                  → React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── assets/
│
├── server/                  → Node.js + Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
│
├── ml-service/              → Python ML prototype
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── docs/                    → Project documentation
│
└── README.md
```

## ✦ Testing & Verification

<details>
<summary><b>Verified application workflows</b></summary>

- Backend health check.
- User login and JWT authentication.
- Authenticated session retrieval.
- Study session creation and persistence.
- Study session update.
- Study session deletion.
- AI analytics API.
- ML prediction endpoint through Swagger.

The Postman collection also includes additional negative validation scenarios. Those should be marked as passed only after individual execution.

</details>

## ✦ Project Documentation

All academic documentation is available inside the `docs/` directory.

<div align="center">

| DOCUMENT | ACCESS |
|:---|:---:|
| **Final Project Report** · PDF | [VIEW ↗](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf) |
| **Final Presentation** · PPTX | [VIEW ↗](docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx) |
| **MongoDB Documentation** · PDF | [VIEW ↗](docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf) |
| **Postman API Documentation** · PDF | [VIEW ↗](docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf) |
| **Postman Collection** · JSON | [VIEW ↗](docs/StudyFlow_Postman_Collection.json) |

</div>

## ✦ Live Deployment

<div align="center">

| SERVICE | LINK |
|:---|:---|
| Frontend | [StudyFlow Application ↗](https://study-flow-red-eta.vercel.app/login) |
| Backend | [Backend API ↗](https://studyflow-backend-qnxc.onrender.com) |
| ML Service | [ML API ↗](https://studyflow-ml-service.onrender.com) |
| Swagger | [API Documentation ↗](https://studyflow-ml-service.onrender.com/docs) |

</div>

<blockquote>
<strong>Deployment note:</strong> These are the previously configured deployment URLs. The updated project must be redeployed before these links can be presented as the final version.
</blockquote>

## ✦ Meet the Developer

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:6C63FF,100:06B6D4" width="80%" alt="Decorative divider"/>

### K. Reshmitha

**B.Tech — Artificial Intelligence & Data Science**

Prathyusha Engineering College

*Aspiring Data Analyst · AI & ML Enthusiast · Developer*

<br/>

<a href="https://github.com/kukatireshmitha986-create/Kukati-Reshmitha-Professional-Portfolio">
<img src="https://img.shields.io/badge/EXPLORE%20MY%20PROFESSIONAL%20PORTFOLIO-6C63FF?style=for-the-badge&logo=github&logoColor=white" alt="Professional portfolio"/>
</a>

<br/><br/>

<a href="https://github.com/kukatireshmitha986-create">
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
</a>
<a href="https://linkedin.com/in/kukati-reshmitha-724686335">
<img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
</a>

<br/><br/>

**[Explore All My Projects & Work →](https://github.com/kukatireshmitha986-create)**

</div>

## ✦ What's Next?

- Integrate the ML service with the main application.
- Improve predictive model training and evaluation.
- Develop intelligent personalized study scheduling.
- Expand analytics and reporting.
- Enhance notifications and automated reminders.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=130&section=footer&color=0:6C63FF,50:8B5CF6,100:06B6D4" width="100%" alt="Footer banner"/>

### STUDYFLOW

**Plan Smarter. Study Better. Achieve More.**

*Built with dedication by K. Reshmitha.*

</div>
