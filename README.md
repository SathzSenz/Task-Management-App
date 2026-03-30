# Task Management App (React + Laravel API)

A full-stack task management application with authentication and CRUD
operations.

## Tech Stack

### Frontend

-   React (Vite)
-   TailwindCSS
-   React Hook Form
-   Zod validation
-   Axios

### Backend

-   Laravel 11
-   Laravel Sanctum (token-based authentication)
-   SQLite (default)
-   Eloquent ORM

------------------------------------------------------------------------

# Project Structure

task-manager/ │ ├── backend (Laravel API) └── frontend (React app)

------------------------------------------------------------------------

# Authentication Design Choice

 Used **Laravel Sanctum token-based authentication**.

### Why token auth?

-   Simple for SPA (React)
-   Stateless API
-   Easy to store token in localStorage
-   No session or CSRF complexity
-   Scalable for mobile apps
-   Secure Bearer token approach

Token flow:

React → POST /api/login → token returned → stored in localStorage → sent
in Authorization header.

------------------------------------------------------------------------

# Backend Setup (Laravel)

## 1. Navigate to backend folder

cd backend

## 2. Install dependencies

composer install

## 3. Configure environment

copy .env.example .env

## 4. Generate app key

php artisan key:generate

## 5. Run migrations

php artisan migrate

OR reset database php artisan migrate:fresh

## 6. Run server

php artisan serve

Backend runs on: http://127.0.0.1:8000

------------------------------------------------------------------------

# Database

Default DB: SQLite

Location: database/database.sqlite

Tables: - users - tasks - personal_access_tokens

------------------------------------------------------------------------

# Seed Test User

php artisan tinker

User::create(\[ 'name' =\> 'Test User', 'email' =\> 'test@mail.com',
'password' =\> bcrypt('123456')\]);

exit

------------------------------------------------------------------------

# API Endpoints

## Auth

POST /api/login

body: { "email":"test@mail.com", "password":"123456" }

response: { "token":"1\|xxxx" }

------------------------------------------------------------------------

## Tasks

GET /api/tasks returns logged user tasks

POST /api/tasks

{ "title":"Task", "description":"desc", "priority":"high",
"due_date":"2026-04-01" }

PATCH /api/tasks/{id}

{ "title":"updated", "status":"done" }

DELETE /api/tasks/{id}

------------------------------------------------------------------------

# Frontend Setup (React)

## 1. Navigate to frontend

cd frontend

## 2. Install dependencies

npm install

## 3. Run development server

npm run dev

Frontend runs on: http://localhost:5173

------------------------------------------------------------------------

# Environment Variables

Frontend axios baseURL:

http://127.0.0.1:8000/api

------------------------------------------------------------------------

# Features

Authentication Protected dashboard Create task Edit task Delete task
Priority labels Due date tracking Token based auth Validation (Zod +
Laravel) Loading states Error handling

------------------------------------------------------------------------

# Future Improvements

User registration page Logout endpoint Refresh tokens Task categories
Task filtering Pagination Drag & drop tasks Task reminders Email
notifications Role based access Docker deployment Unit tests Dark mode
UI Mobile responsive improvements Task search feature

------------------------------------------------------------------------

# Run Full Project

Terminal 1: cd backend php artisan serve

Terminal 2: cd frontend npm run dev

Login credentials: test@mail.com 123456

------------------------------------------------------------------------

# Author

Full stack demo project using React + Laravel API
