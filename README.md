# CareerTrack – Student Career & Placement Management System

CareerTrack is a full-stack web application designed to help students manage their career development and placement activities in one place.

Students can track their technical skills, manage projects, maintain job application records, and monitor their career progress through an interactive dashboard.

## Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Dashboard:** View skills, projects, job applications and career analytics.
- **Skills Management:** Add, update, view and delete technical skills.
- **Project Management:** Maintain project details and technology information.
- **Job Application Tracker:** Track applications, company names, job roles and application statuses.
- **Search and Filtering:** Search applications, filter by status and sort records.
- **Student Profile:** Manage personal and academic information.
- **Responsive Design:** User-friendly interface across desktop and mobile devices.

## Project Screenshots

### 1. Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### 2. Skills Management
![CareerTrack Skills](screenshots/skills.png)

### 3. Projects Management
![CareerTrack Projects](screenshots/projects.png)

### 4. Job Applications
![CareerTrack Job Applications](screenshots/jobapplications.png)

### 5. Student Profile
![CareerTrack Profile](screenshots/profile.png)

---


## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Recharts

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication

### Database
- PostgreSQL

### Tools
- Visual Studio Code
- Git
- GitHub
- Postman / Swagger UI

## Project Structure

```text
CareerTrack/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── database.py
│   └── main.py
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── App.css
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/chinthagumpulatejaswini-coder/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables in a `.env` file, including your PostgreSQL database URL and JWT secret.

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend API: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Future Improvements

- Live deployment
- Enhanced career analytics
- Additional placement-related features

## Author

**Chinthagumpula Tejaswini**

B.Tech Computer Science and Engineering

GitHub: https://github.com/chinthagumpulatejaswini-coder

---

*Developed as a full-stack portfolio project to simplify student career and placement management.*