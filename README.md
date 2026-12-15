# Patient Admission Management App

A full-stack hospital **Patient Admission Management** web application built with **React.js (JavaScript)**, **Java Spring Boot**, and **MySQL**. Hospital staff can admit patients, view all records, search by name, filter by ward/department/doctor, edit patient details, mark patients as discharged, and delete records with confirmation.

---

## Live Application

- **Live Frontend URL:** `https://patient-admission-management-app-silk.vercel.app`
- **Live Backend API URL:** `https://patient-admission-management-app-qoyu.onrender.com/api/health`

---

## Tech Stack

- **Frontend:** React.js (JavaScript, Vite, CSS3, Lucide Icons)
- **Backend:** Java 21, Spring Boot 3.4.1 (Spring Web, Spring Data JPA, Spring Validation)
- **Database:** MySQL 8 (Hibernate/JPA ORM, persistent storage across server restarts)

---

## Implemented Features

1. **Add Patient:** Register new patient admissions with all 8 required fields (`Name`, `Age`, `Gender`, `Ward`, `Department`, `Doctor`, `Admission Date`, `Status` defaulting to `Admitted`).
2. **View All Patients:** Displays all records in a clean table on desktop/tablet and structured cards on mobile, along with summary cards (Total, Admitted, Discharged).
3. **Filter Patients:** Combinable dropdown filters for **Ward**, **Department**, **Doctor**, and **Status**.
4. **Search Patients:** Case-insensitive search by patient **Name** (works together with active filters).
5. **Edit Patient:** Update any patient field including status.
6. **Delete Patient (with Confirmation):** Prompts with a confirmation modal before permanently deleting a record.
7. **Mark as Discharged:** One-click status update from `Admitted` to `Discharged` via `PATCH /api/patients/{id}/discharge`.
8. **Responsive Design:** Adapts cleanly across mobile phones, tablets, and desktops.
9. **Dual Validation (Frontend + Backend):**
   - **Name:** Required, letters and spaces only
   - **Age:** Required, whole number between `0` and `120`
   - **Gender, Ward, Department, Doctor:** Required, must be selected from allowed hospital lists
   - **Admission Date:** Required, cannot be a future date
   - Backend rejects invalid payloads with HTTP `400 Bad Request` and clear per-field JSON error messages.

---

## Project Structure

```text
.
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   ├── .env.example
│   └── src/
│       ├── main/java/com/dscribe/patient/
│       │   ├── PatientManagementApplication.java
│       │   ├── config/          # CORS and HospitalOptions registry
│       │   ├── controller/      # PatientController REST endpoints
│       │   ├── dto/             # PatientRequest, PatientResponse, ApiErrorResponse
│       │   ├── entity/          # Patient JPA entity & PatientStatus enum
│       │   ├── exception/       # GlobalExceptionHandler & ResourceNotFoundException
│       │   ├── repository/      # PatientRepository (JPA + JPQL filtering)
│       │   ├── service/         # PatientService & PatientServiceImpl
│       │   └── validation/      # @AllowedOption custom Bean Validator
│       ├── main/resources/
│       │   └── application.properties
│       └── test/                # MockMvc integration tests
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/          # Header, StatsCards, FilterBar, PatientTable, Modals, Toast
│       ├── constants/           # Dropdown options
│       ├── services/            # REST API client
│       ├── utils/               # Form validation & date formatting
│       ├── App.jsx
│       └── App.css
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/patients` | Admit (create) a new patient |
| `GET` | `/api/patients` | List patients (supports `?search=&ward=&department=&doctor=&status=`) |
| `GET` | `/api/patients/{id}` | Get a single patient by ID |
| `PUT` | `/api/patients/{id}` | Update an existing patient |
| `DELETE` | `/api/patients/{id}` | Delete a patient record |
| `PATCH` | `/api/patients/{id}/discharge` | Mark patient status as `Discharged` |
| `GET` | `/api/patients/stats` | Get total, admitted, and discharged counts |
| `GET` | `/api/patients/options` | Get allowed dropdown lists |
| `GET` | `/api/health` | Health check endpoint |

---

## Local Setup Instructions

### Prerequisites

- Java 21+
- Apache Maven 3.9+
- MySQL Server 8.0+
- Node.js 18+ and npm

### 1. Configure Environment Variables (No Hardcoded Passwords)

Set the MySQL credentials via environment variables (PowerShell example):

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/patient_admission_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

### 2. Run the Spring Boot Backend

```powershell
cd backend
mvn spring-boot:run
```

The backend starts on `http://localhost:8081` and automatically creates the `patient_admission_db` database and `patients` table if they do not exist.

To run backend tests:

```powershell
cd backend
mvn test
```

### 3. Run the React Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. In development, Vite proxies `/api/*` requests directly to `http://localhost:8081`.

---

## Deployment Guide

1. **MySQL Database:** Create a managed MySQL database (e.g., Aiven, Railway, or Clever Cloud) and copy the JDBC URL, username, and password.
2. **Backend (Render / Railway / Koyeb using Docker):**
   - Deploy `backend/` using the provided `backend/Dockerfile`.
   - Set environment variables: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `ALLOWED_ORIGINS` (your deployed Vercel frontend URL).
3. **Frontend (Vercel / Netlify):**
   - Deploy `frontend/` with root directory `frontend`, build command `npm run build`, and output directory `dist`.
   - Set environment variable `VITE_API_BASE_URL` to your deployed backend URL.

---

## Screenshots

<img width="1365" height="767" alt="image" src="https://github.com/user-attachments/assets/4ff3b03e-0c75-4a20-8eec-403d7e04e236" />
<img width="1365" height="767" alt="image" src="https://github.com/user-attachments/assets/86e50a0d-4cb6-4ed5-83be-b66b9f82727c" />
<img width="231" height="509" alt="image" src="https://github.com/user-attachments/assets/507e9aa3-a682-4864-829f-797b762acfe7" />
<img width="245" height="539" alt="image" src="https://github.com/user-attachments/assets/e60a3ea2-a09a-4bff-b662-252bccf6f8cc" />

