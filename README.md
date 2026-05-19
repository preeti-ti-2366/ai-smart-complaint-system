# AI Smart Complaint Management System

## Project Overview

AI Smart Complaint Management System is a full-stack MERN application that allows users to register complaints online, track complaint status, and receive AI-powered complaint analysis.

The system uses Gemini AI API to:
- Detect complaint urgency
- Recommend responsible department
- Generate complaint summaries
- Generate automatic response messages

---

## Tech Stack

### Frontend
- React.js
- Vite
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

### Authentication
- JWT Authentication
- bcrypt Password Hashing

### AI Integration
- Gemini AI REST API

### Deployment
- Render

---

## Features

### Authentication
- User Signup
- User Login
- JWT Token Authentication
- Protected Routes
- Logout Functionality

### Complaint Management
- Add Complaint
- View Complaints
- Update Complaint Status
- Search Complaints by Location

### AI Features
- Complaint Priority Detection
- Department Recommendation
- Complaint Summary
- Auto-generated Response

---

## Folder Structure

project-root/
│
├── backend/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── server.js
│ └── .env
│
├── frontend/
│ ├── src/
│ ├── public/
│ └── vite.config.js

---

## API Endpoints

### Authentication APIs

#### Signup
POST /api/auth/signup

#### Login
POST /api/auth/login

---

### Complaint APIs

#### Add Complaint
POST /api/complaints

#### Get All Complaints
GET /api/complaints

#### Update Complaint Status
PUT /api/complaints/:id

#### Search Complaint by Location
GET /api/complaints/search?location=Ghaziabad

---

### AI API

#### Analyze Complaint
POST /api/ai/analyze

---

## Live URLs

### Frontend
https://ai-complaint-frontend-jlyj.onrender.com

### Backend
https://ai-complaint-backend-kz28.onrender.com

---

## GitHub Repository

https://github.com/preeti-ti-2366/ai-smart-complaint-system

---

## Installation Steps

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend .env

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_key
```

---

## Author

Preeti Tiwari