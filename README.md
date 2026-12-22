# StudyFlow – AI-Powered Smart Study Planner

\<p align="center">
&#x20; \<strong>Plan Smarter. Stay Consistent. Track Your Progress.\</strong>
\</p>

\<p align="center">
&#x20; A full-stack study planning platform that helps students organize learning sessions, monitor academic progress, and build consistent study habits through an intuitive, data-driven workspace.
\</p>

\<p align="center">
&#x20; \<a href="[https://study-flow-red-eta.vercel.app/login](https://study-flow-red-eta.vercel.app/login)">Live Application\</a> •
&#x20; \<a href="[https://studyflow-ml-service.onrender.com/docs](https://studyflow-ml-service.onrender.com/docs)">ML API Documentation\</a> •
&#x20; \<a href="[https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner](https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner)">GitHub Repository\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge&logo=react](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge\&logo=react)" alt="React"/>
&#x20; \<img src="[https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js](https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge\&logo=node.js)" alt="Node.js"/>
&#x20; \<img src="[https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge&logo=mongodb](https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge\&logo=mongodb)" alt="MongoDB"/>
&#x20; \<img src="[https://img.shields.io/badge/ML-Scikit--learn-orange?style=for-the-badge&logo=scikitlearn](https://img.shields.io/badge/ML-Scikit--learn-orange?style=for-the-badge\&logo=scikitlearn)" alt="Scikit-learn"/>
&#x20; \<img src="[https://img.shields.io/badge/API-FastAPI-009688?style=for-the-badge&logo=fastapi](https://img.shields.io/badge/API-FastAPI-009688?style=for-the-badge\&logo=fastapi)" alt="FastAPI"/>
\</p>

---

## 1. Overview

**StudyFlow** is a full-stack web application designed to make academic planning more organized, measurable, and effective.

Students often struggle to manage multiple subjects, maintain consistent study schedules, track completed work, and identify areas that require improvement.

StudyFlow addresses these challenges through a centralized platform that combines study-session management, progress analytics, personalized study guidance, and productivity tools.

The application follows a modular architecture with a React frontend, Node.js and Express backend, MongoDB database, and a separately deployed Python-based machine learning prototype.

## 2. Live Deployment

| Component             | Deployment                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Frontend Application  | [Open StudyFlow](https://study-flow-red-eta.vercel.app/login)                                |
| Backend REST API      | [Backend Service](https://studyflow-backend-qnxc.onrender.com)                               |
| ML Prediction Service | [ML Service](https://studyflow-ml-service.onrender.com)                                      |
| ML API Documentation  | [FastAPI Swagger UI](https://studyflow-ml-service.onrender.com/docs)                         |
| Source Code           | [GitHub Repository](https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner) |

## 3. Key Features

### Study Management

- Create, view, update, and delete study sessions.
- Organize learning activities by subject and topic.
- Schedule study dates and reminder times.
- Track session status as Pending or Completed.
- Access only the authenticated user's own sessions.

### Dashboard

- Centralized overview of study activity.
- Quick access to important application modules.
- Visibility into planned and completed sessions.

### Analytics and Progress Tracking

- Study completion metrics.
- Subject-wise study analytics.
- Planned and completed study duration.
- Identification of improvement areas.
- Data-driven study recommendations.

### AI Study Assistant

- Rule-based study guidance using available session and analytics data.
- Quick prompts for daily planning, progress analysis, and consistency improvement.
- Contextual recommendations based on predefined study-support rules.

### Productivity and Learning Tools

- Focus timer.
- Notes management.
- Quizzes and revision tools.
- Weak-topic tracking.
- Learning resources.
- Reports and progress summaries.

### Motivation and Personalization

- Achievements.
- Study challenges.
- Profile management.
- Notifications.
- Settings and help.

## 4. Technology Stack

| Layer                     | Technologies                        |
| ------------------------- | ----------------------------------- |
| Frontend                  | React.js, Vite, JavaScript, CSS     |
| Backend                   | Node.js, Express.js                 |
| Database                  | MongoDB, Mongoose                   |
| Authentication            | JSON Web Tokens (JWT), bcryptjs     |
| Machine Learning          | Python, scikit-learn, pandas, NumPy |
| ML API                    | FastAPI, Uvicorn                    |
| API Testing               | Postman                             |
| Frontend Deployment       | Vercel                              |
| Backend and ML Deployment | Render                              |
| Version Control           | Git and GitHub                      |

## 5. System Architecture

```text
             STUDENT
                |
                v
       +-------------------+
       |  React + Vite UI  |
       |                   |
       | Dashboard         |
       | Study Planner     |
       | Analytics         |
       | AI Assistant      |
       | Productivity Tools|
       +-------------------+
                |
                | HTTP / REST API
                v
       +-------------------+
       | Node.js + Express |
       |                   |
       | Authentication    |
       | Session Management|
       | AI Analytics      |
       | Authorization     |
       +-------------------+
                |
                | Mongoose
                v
       +-------------------+
       |     MongoDB       |
       |                   |
       | Users             |
       | Study Sessions    |
       +-------------------+


       SEPARATE ML PROTOTYPE
       
       +-------------------+
       | Python FastAPI    |
       +-------------------+
                |
                v
       +-------------------+
       | Random Forest     |
       | Classifier        |
       +-------------------+
                |
                v
       Completion Probability
```

**Architecture note:** The machine learning service is deployed and tested independently. It is currently a prototype and is not integrated into the main React/Node application workflow.

## 6. Database Design – MongoDB

StudyFlow uses MongoDB for persistent storage and Mongoose for schema definition and validation.

### User Collection

| Field       | Description                |
| ----------- | -------------------------- |
| `_id`       | Unique MongoDB ObjectId    |
| `name`      | User's name                |
| `email`     | Unique email address       |
| `password`  | Hashed password            |
| `createdAt` | Account creation timestamp |
| `updatedAt` | Last update timestamp      |

### StudySession Collection

| Field          | Description                    |
| -------------- | ------------------------------ |
| `_id`          | Unique session identifier      |
| `subject`      | Subject name                   |
| `topic`        | Study topic                    |
| `studyDate`    | Scheduled study date           |
| `duration`     | Planned duration in minutes    |
| `reminderTime` | Reminder time in HH\:mm format |
| `status`       | Pending or Completed           |
| `user`         | ObjectId reference to User     |
| `createdAt`    | Record creation timestamp      |
| `updatedAt`    | Last update timestamp          |

### Database Design Highlights

- Document-oriented data storage.
- Mongoose schema validation.
- User-to-session relationship through MongoDB ObjectId.
- Automatic timestamps.
- User-specific session queries to enforce data ownership.

## 7. REST API Documentation

The backend exposes RESTful endpoints for authentication, study-session management, and analytics.

### Authentication APIs

| Method | Endpoint             | Purpose             |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Authenticate a user |

### Study Session APIs

| Method | Endpoint            | Purpose                                               |
| ------ | ------------------- | ----------------------------------------------------- |
| GET    | `/api/sessions`     | Retrieve all sessions belonging to the logged-in user |
| POST   | `/api/sessions`     | Create a study session                                |
| GET    | `/api/sessions/:id` | Retrieve a specific session                           |
| PUT    | `/api/sessions/:id` | Update a study session                                |
| DELETE | `/api/sessions/:id` | Delete a study session                                |

### Analytics API

| Method | Endpoint            | Purpose                               |
| ------ | ------------------- | ------------------------------------- |
| GET    | `/api/ai/analytics` | Retrieve personalized study analytics |

**Authorization:** Protected endpoints require a valid JWT Bearer token.

## 8. API Testing with Postman

A reusable Postman collection named **StudyFlow API Testing** is included in the project under:

`docs/StudyFlow_Postman_Collection.json`

The collection contains 16 configured requests covering:

- User registration and login.
- Study-session CRUD operations.
- Session deletion verification.
- Unauthorized requests.
- Invalid JWT handling.
- Missing and invalid input validation.
- Invalid session identifiers.
- AI analytics.

### Automated Collection Variable

The Create Session request includes a Postman test script that captures the newly created session ID:

```javascript
const response = pm.response.json();

if (response.success && response.session && response.session._id) {
    pm.collectionVariables.set(
        "sessionId",
        response.session._id
    );

    console.log(
        "Session ID saved:",
        response.session._id
    );
}
```

This allows subsequent requests to reuse the generated session identifier.

The collection is configured for repeatable API testing. Not all negative-case requests have been individually executed.

## 9. Security and Validation

Security and data integrity are important parts of the backend implementation.

- Password hashing using bcryptjs.
- JWT-based user authentication.
- Protected routes for authenticated operations.
- User-specific database queries.
- Mongoose schema validation.
- Required-field validation.
- Subject and topic length restrictions.
- Positive integer validation for study duration.
- Reminder time validation in 24-hour HH\:mm format.
- Environment variables for sensitive configuration.
- Environment files and secrets excluded from Git version control.

## 10. Machine Learning Extension

StudyFlow includes an independently deployed machine learning prototype for estimating study-session completion probability.

### Model Details

| Component     | Implementation         |
| ------------- | ---------------------- |
| Model         | RandomForestClassifier |
| Framework     | scikit-learn           |
| API Framework | FastAPI                |
| Deployment    | Render                 |
| Prediction    | Completion probability |

### Input Features

- Subject
- Planned duration
- Completed sessions
- Total sessions
- Completion rate
- Average study duration
- Overdue sessions

### Example Prediction

```json
{
  "success": true,
  "data": {
    "completion_probability": 84.95,
    "prediction": "Likely to complete"
  },
  "model_info": {
    "type": "RandomForestClassifier",
    "training_data": "synthetic",
    "production_ready": false
  }
}
```

**Important:** The current model is trained using synthetic data. It is an experimental proof of concept, not a validated production prediction system. It is also not yet integrated into the main application workflow.

## 11. Testing and Verification

The following primary workflows have been successfully verified against the deployed application:

| Test                            | Observed Result     |
| ------------------------------- | ------------------- |
| Backend health check            | Successful          |
| User login                      | Successful          |
| Authenticated session retrieval | Successful          |
| Create study session            | Successful          |
| Retrieve saved session          | Successful          |
| Update session status           | Successful          |
| Delete study session            | Successful          |
| AI analytics endpoint           | Successful          |
| ML prediction endpoint          | HTTP 200            |
| Frontend application pages      | Opened successfully |

The temporary session created for live CRUD verification was deleted after testing.

## 12. Project Structure

```text
StudyFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── ml-service/
│   ├── app/
│   ├── tests/
│   ├── requirements.txt
│   └── ...
│
├── docs/
│   └── StudyFlow_Postman_Collection.json
│
├── .gitignore
└── README.md
```

*Folder names above illustrate the main project organization; adjust them if the actual repository structure differs.*

## 13. Local Setup and Installation

### Prerequisites

- Node.js and npm
- Python 3.11+
- MongoDB connection
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner.git

cd StudyFlow-AI-Smart-Planner
```

### Step 2: Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory using the following template:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Step 3: Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### Step 4: Configure the ML service

Open another terminal:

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

Start the FastAPI service using the actual application module:

```bash
uvicorn app.main:app --reload --port 8000
```

Open the Swagger documentation:

```text
http://localhost:8000/docs
```

**Note:** Use the actual FastAPI module path if it differs from `app.main:app`. Configure all environment variables locally. Never upload real `.env` files, passwords, database connection strings or JWT secrets to GitHub.

## 14. Future Enhancements

- Integrate completion predictions into the main application.
- Train and evaluate ML models using real, consented student study data.
- Introduce scheduled study reminders.
- Expand personalized recommendations.
- Add advanced long-term progress analytics.
- Improve automated testing and monitoring.
- Enhance learning insights with subject-level trends.

## 15. Screenshots

Add actual screenshots of the running application in this section.

Suggested repository organization:

```text
docs/
└── screenshots/
    ├── dashboard.png
    ├── study-planner.png
    ├── analytics.png
    ├── ai-assistant.png
    ├── mongodb-database.png
    ├── postman-login.png
    ├── postman-create-session.png
    ├── postman-crud-testing.png
    └── ml-prediction.png
```

Once the screenshots are uploaded to GitHub, display them using Markdown:

```markdown
![StudyFlow Dashboard](docs/screenshots/dashboard.png)

![Study Planner](docs/screenshots/study-planner.png)

![Analytics](docs/screenshots/analytics.png)
```

Only include screenshots that have actually been added to the repository.

---

## 16. Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

Areas of Interest:

- Data Analytics
- Python Programming
- Machine Learning
- Data Visualization
- Full-Stack Development

**GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)

**LinkedIn:** [Connect on LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)

---

\<p align="center">   \<strong>StudyFlow – Turning Study Plans into Measurable Progress.\</strong> \</p>
