
# 🚗 Campus Ride Share

<p align="center">
  <strong>A campus-focused ride-sharing platform built to make student transportation easier, smarter, and more convenient.</strong>
</p>

<p align="center">
  <a href="https://github.com/binitnayak/Campus-Ride-Share">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-TypeScript-blue?style=for-the-badge&logo=react" alt="React">
</p>

---

## 🌐 Overview

**Campus Ride Share** is a web application designed for students who want to **offer, discover, and book rides** within or around their campus.

The platform focuses on making student transportation more organized by bringing ride discovery and booking into one place.

### 🎯 Problem

Students often depend on informal communication to find rides to and from campus.

This can make it difficult to:

- Find available rides
- Know the ride details
- Coordinate with other students
- Keep track of bookings
- Manage offered rides

### 💡 Solution

Campus Ride Share provides a centralized platform where students can:

> **Create → Discover → Book → Manage**

their campus rides through a single application.

---

## ✨ Features

### 🚘 Ride Management

- Create a new ride
- Add ride information
- View available rides
- View individual ride details
- Manage published rides

### 🎫 Booking System

- Browse available rides
- Book a ride
- View booking information
- Manage existing bookings

### 📊 Dashboard

- Centralized user dashboard
- Ride management
- Booking management
- Quick access to important information

### 📱 Modern UI

- Responsive layout
- Clean navigation
- Component-based interface
- Mobile-friendly design

---

## 🧰 Tech Stack

| Technology | Purpose |
|------------|---------|
| ⚛️ React | UI development |
| ▲ Next.js | Full-stack web framework |
| 📘 TypeScript | Type-safe development |
| 🎨 CSS / Tailwind CSS | Styling |
| 🗄️ MongoDB | Database |
| 🔗 Next.js API | Backend/API functionality |
| 🐙 Git & GitHub | Version control |
| ▲ Vercel | Deployment |

---

## 🏗️ Application Structure

```text
Campus-Ride-Share/
│
└── frontend/
    │
    ├── app/
    │   │
    │   ├── dashboard/
    │   │   └── page.tsx
    │   │
    │   ├── rides/
    │   │   └── [id]/
    │   │       └── page.tsx
    │   │
    │   ├── bookings/
    │   │   └── page.tsx
    │   │
    │   └── page.tsx
    │
    ├── public/
    │
    ├── package.json
    ├── tsconfig.json
    └── README.md


