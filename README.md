# D.A.R.T - Dodo Animal Rescue Team

A full-stack web application developed to support the operations of volunteer-driven NGOs like Dodo Animal Rescue Team (D.A.R.T).

## Problem Statement

Small animal rescue organizations face significant challenges in managing rescue requests, maintaining donor transparency, and tracking treatment progress. Most operations are handled manually through WhatsApp and Instagram, leading to missed requests, inconsistent donations, and limited accountability.

## Solution

D.A.R.T platform provides a centralized, transparent, and efficient system for:
- Reporting injured animals
- Managing rescued animals and their treatment
- Accepting donations with clear utilization tracking
- Admin dashboard for NGO team to monitor all activities

## Features

### Public Features
- Browse animals with photos, stories, and donation progress
- Submit rescue requests
- Donate to specific animals or general fund

### Admin Features
- Secure admin login
- View and manage animals, rescue requests, and donations
- Add new animals with details and target amount

## Technology Stack

- **Frontend**: React.js (Vite) + Tailwind CSS + Axios
- **Backend**: Spring Boot + Spring Data JPA + Hibernate
- **Database**: MySQL

## Architecture

- Layered Backend Architecture (Controller → Service → Repository)
- RESTful APIs for frontend-backend communication
- JPA/Hibernate for ORM

## How to Run

### Backend
1. Import `dart-backend` in Eclipse
2. Update MySQL credentials in `application.properties`
3. Run `DartBackendApplication.java`

### Frontend
```bash
cd dart-frontend
npm install
npm run dev