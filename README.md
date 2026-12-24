<div align="center">

<img src="assets/readme/banner.svg" alt="StudyFlow — AI-Powered Smart Study Planner" width="100%">

<p><b>A full-stack study workspace that turns scattered plans into trackable progress.</b></p>

<a href="https://study-flow-red-eta.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-6D28D9?style=for-the-badge" alt="Live demo"></a>
<a href="https://studyflow-ml-service.onrender.com/docs"><img src="https://img.shields.io/badge/ML_API_Docs-0E7490?style=for-the-badge" alt="ML API documentation"></a>
<a href="https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner"><img src="https://img.shields.io/badge/Source_Code-111633?style=for-the-badge&logo=github" alt="Source code"></a>

<p>
<img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" alt="MongoDB">
<img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI">
<img src="https://img.shields.io/badge/scikit--learn-F7931E?logo=scikitlearn&logoColor=white" alt="scikit-learn">
</p>

<sub><a href="#-product-tour">Product tour</a> · <a href="#-features">Features</a> · <a href="#-architecture">Architecture</a> · <a href="#-api">API</a> · <a href="#-quality-assurance">Quality</a> · <a href="#-run-it-locally">Run locally</a> · <a href="#-documentation">Docs</a></sub>

</div>

---

## ◆ Why StudyFlow

Study plans usually live in notebooks, alarms and memory, so it is hard to see what is **done**, **pending** or **overdue**. StudyFlow keeps sessions, reminders and progress in one private workspace.

<table>
<tr>
<td width="25%" align="center"><h3>Plan</h3>Subject, topic, date, duration and reminder time</td>
<td width="25%" align="center"><h3>Focus</h3>Work through sessions with focus tools</td>
<td width="25%" align="center"><h3>Track</h3>Completion and study-time analytics</td>
<td width="25%" align="center"><h3>Improve</h3>Rule-based guidance from your own data</td>
</tr>
</table>

## ◆ Product tour

<div align="center">
<img src="assets/readme/dashboard.png" alt="Dashboard with daily progress" width="92%">
<br><sub><b>Dashboard</b> — today's sessions, completion and study time</sub>
</div>

<br>

<table>
<tr>
<td width="50%" align="center"><img src="assets/readme/ai-assistant.png" alt="AI Study Assistant"><br><sub><b>AI Study Assistant</b> — predefined, rule-based guidance</sub></td>
<td width="50%" align="center"><img src="assets/readme/sessions.png" alt="Session list with status labels"><br><sub><b>Sessions</b> — Completed, Due Now and Overdue</sub></td>
</tr>
<tr>
<td align="center"><img src="assets/readme/add-session.png" alt="Add study session form" width="70%"><br><sub><b>New session</b></sub></td>
<td align="center"><img src="assets/readme/mobile.png" alt="Mobile dashboard" width="45%"><br><sub><b>Responsive mobile view</b></sub></td>
</tr>
</table>

<sub>Screenshots come from different stages of development, so the current interface may differ.</sub>

## ◆ Features

<table>
<tr>
<td width="33%" valign="top"><b>🔐 Secure accounts</b><br>Registration, login, hashed passwords and protected data.</td>
<td width="33%" valign="top"><b>🗓️ Study Planner</b><br>Create, view, update and delete study sessions.</td>
<td width="33%" valign="top"><b>📊 Dashboard & Analytics</b><br>Progress, completion and duration insights.</td>
</tr>
<tr>
<td valign="top"><b>🤖 AI Study Assistant</b><br>Rule-based suggestions. Not a generative chatbot.</td>
<td valign="top"><b>⏱️ Focus & reminders</b><br>Focus timer and in-app reminder indicators.</td>
<td valign="top"><b>📝 Notes & Resources</b><br>Keep study notes and learning material together.</td>
</tr>
<tr>
<td valign="top"><b>🔁 Revision & Quizzes</b><br>Revisit topics, self-check and watch weak areas.</td>
<td valign="top"><b>🏆 Motivation</b><br>Achievements and study challenges.</td>
<td valign="top"><b>📈 Reports & Settings</b><br>Summaries, notifications, profile, preferences and help.</td>
</tr>
</table>

## ◆ Tech stack

| Layer | Tools |
|:--|:--|
| **Frontend** | React · Vite · JavaScript · HTML · CSS · React Router |
| **Backend** | Node.js · Express.js · REST |
| **Data** | MongoDB Atlas · Mongoose |
| **Security** | JSON Web Tokens · bcryptjs |
| **ML prototype** | Python · FastAPI · pandas · NumPy · scikit-learn · joblib |
| **Workflow** | Postman · Git · GitHub |
| **Hosting** | Vercel · Render |

## ◆ Architecture

```mermaid
flowchart LR
    subgraph APP["Main application"]
        direction LR
        U([Student]) --> R["React + Vite<br/>Vercel"]
        R -->|HTTPS + Bearer token| E["Express REST API<br/>Render"]
        E --> J{"JWT<br/>middleware"}
        J --> C["Controllers"]
        C -->|Mongoose| M[("MongoDB Atlas")]
    end
    subgraph ML["Separate experimental service"]
        direction LR
        S([Swagger / HTTP client]) --> F["FastAPI<br/>Render"]
        F --> RF["Random Forest"]
        RF --> P["Completion probability"]
    end
```

> The ML service is deployed on its own. The React and Express application does **not** call it.

## ◆ Engineering notes

- **Frontend:** organised into components, pages and services. Signed-in screens are protected, and API calls carry the token.
- **Backend:** routes → authentication middleware → controllers → Mongoose models.
- **Ownership:** every session stores a `user` reference, and session queries are scoped to the signed-in user.
- **Data model:** two collections, `users` and `studysessions`, in a one-to-many relationship.

```text
User ─────────────< StudySession
name                subject, topic, studyDate
email (unique)      duration, reminderTime (HH:mm)
password (hash)     status: Pending | Completed
timestamps          user → User, timestamps
```

## ◆ API

Protected routes expect `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose | Auth |
|:--|:--|:--|:--:|
| `POST` | `/api/auth/register` | Create an account | — |
| `POST` | `/api/auth/login` | Log in and receive a JWT | — |
| `GET` | `/api/sessions` | List your sessions | 🔒 |
| `POST` | `/api/sessions` | Create a session | 🔒 |
| `GET` | `/api/sessions/:id` | Get one session | 🔒 |
| `PUT` | `/api/sessions/:id` | Update or complete | 🔒 |
| `DELETE` | `/api/sessions/:id` | Delete a session | 🔒 |
| `GET` | `/api/ai/analytics` | Study analytics | 🔒 |

## ◆ Machine-learning prototype

<table>
<tr>
<td width="55%" valign="top">

**Question explored:** is a planned session likely to be completed?

`POST /api/v1/predict/completion`

**Inputs**
`subject` · `planned_duration` · `completed_sessions` · `total_sessions` · `completion_rate` · `average_study_duration` · `overdue_sessions`

**Output**
A completion probability and a label from a `RandomForestClassifier`.

</td>
<td width="45%" valign="top">

```json
{
  "completion_probability": 84.95,
  "prediction": "Likely to complete"
}
```

One sample prediction, **not** model accuracy.

</td>
</tr>
</table>

> [!WARNING]
> Experimental: trained on **synthetic data**, **not production-ready** and **not integrated** into the main application.

<details>
<summary>View the Swagger documentation</summary>
<br>
<img src="assets/readme/ml-swagger.png" alt="FastAPI Swagger documentation">
</details>

## ◆ Quality assurance

| Core workflow | Result |
|:--|:--:|
| Backend health check | ✅ Verified |
| Login returns a JWT | ✅ Verified |
| Session creation and retrieval | ✅ Verified |
| Database persistence | ✅ Verified |
| Session update and completion | ✅ Verified |
| Session deletion | ✅ Verified |
| Analytics response | ✅ Verified |
| ML endpoint returns HTTP 200 | ✅ Verified |

The Postman collection holds **16 requests**, including authentication and validation failures. The evidence document records **16/16 passed**: 14 with response screenshots and 2 confirmed by the developer. API screenshots were captured against a local server. Load testing and security audits have not been performed.

## ◆ Project structure

```text
StudyFlow-AI-Smart-Planner/
├── client/              # React + Vite
│   ├── public/
│   ├── src/             # components, pages, services
│   └── vercel.json
├── server/              # Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── ml-service/          # FastAPI prototype
│   ├── app/
│   ├── tests/
│   └── requirements.txt
├── docs/                # report, slides, API evidence
├── screenshots/
├── assets/readme/       # README artwork
└── README.md
```

## ◆ Run it locally

**You need:** Node.js and npm, Python 3, Git and a MongoDB connection.

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git
cd StudyFlow-AI-Smart-Planner
```

**1. Backend**

Create `server/.env` (copy `.env.example` if present):

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-long-random-secret>
CLIENT_URL=http://localhost:5173
```

```bash
cd server
npm install
npm run dev
```

**2. Frontend** (new terminal, from the project root)

Create `client/.env`:

```env
VITE_API_URL=<your-backend-url>
```

Match the URL format expected by the code in `client/src/services`.

```bash
cd client
npm install
npm run dev
```

**3. ML service** (new terminal, from the project root)

```bash
cd ml-service
python -m venv .venv

# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

If prediction returns `503`, the model has not been trained or loaded yet.

> Never commit `.env` files, passwords, secrets or connection strings.

## ◆ Deployment

| Service | Configured URL |
|:--|:--|
| Frontend | https://study-flow-red-eta.vercel.app/ |
| Backend | https://studyflow-backend-qnxc.onrender.com/ |
| ML Swagger | https://studyflow-ml-service.onrender.com/docs |

These are the configured deployments. They may not reflect the latest commit, and free hosting can be slow on the first request.

## ◆ Documentation

<table>
<tr>
<td width="50%" valign="top">📘 <a href="docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Project_Report.pdf"><b>Project report</b></a><br>Design, implementation, testing and deployment.</td>
<td width="50%" valign="top">📽️ <a href="docs/StudyFlow_AI_Powered_Smart_Study_Planner_Final_Presentation.pptx"><b>Presentation</b></a><br>The project story in slides.</td>
</tr>
<tr>
<td valign="top">🍃 <a href="docs/StudyFlow_MongoDB_Database_Design_and_Implementation_Documentation.pdf"><b>MongoDB design</b></a><br>Schemas, relationships and CRUD.</td>
<td valign="top">🧪 <a href="docs/StudyFlow_Postman_API_Testing_and_Evidence_Documentation%20%281%29.pdf"><b>API testing evidence</b></a><br>Requests, responses and results.</td>
</tr>
<tr>
<td colspan="2" align="center">📦 <a href="docs/StudyFlow_Postman_Collection.json"><b>Postman collection (JSON)</b></a></td>
</tr>
</table>

## ◆ Roadmap

- [ ] Integrate completion prediction through the backend
- [ ] Train and validate on real, consented study data
- [ ] Add email or push reminders
- [ ] Add automated API and frontend tests

---

<div align="center">

## K. Reshmitha

**B.Tech — Artificial Intelligence and Data Science**<br>
Prathyusha Engineering College

Data Analytics · Python & SQL · AI · Machine Learning · Full-Stack Development · Data Visualization

<a href="https://linkedin.com/in/kukati-reshmitha-724686335"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn"></a>
<a href="https://github.com/kukatireshmitha986-create"><img src="https://img.shields.io/badge/GitHub-111633?style=for-the-badge&logo=github" alt="GitHub"></a>

<sub>StudyFlow · Plan smarter. Stay consistent. Track your progress.</sub>

</div>
