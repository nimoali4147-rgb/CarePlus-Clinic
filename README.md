# 🏥 CarePlus Clinic Management System

**CarePlus** is a modern, responsive clinic management web application designed to make healthcare appointments easier for patients and more manageable for doctors and clinic staff.

Patients can discover doctors, search by specialty, and book appointments online, while doctors can manage appointments, patients, and their availability through dedicated dashboards.

🔗 **Live Demo:** https://care-plus-clinic-eta.vercel.app/

## 📌 About the Project

CarePlus was built to address the challenges of traditional appointment booking, such as long waiting times, manual scheduling, and difficulty finding the right doctor.

The application provides a digital workflow where patients can find a doctor and schedule an appointment before visiting the clinic, while doctors can manage their appointments and schedules from one place.


## ✨ Key Features

### 👩‍⚕️ Patient Portal

* 🏠 **Landing Page** — Introduction to the clinic and available services.
* 👨‍⚕️ **Doctors Directory** — Browse available doctors and their specialties.
* 🔎 **Search & Filter** — Search doctors by name or medical specialty.
* 📅 **Appointment Booking** — Select a doctor, date, time, and provide appointment details.
* 🔐 **Authentication** — Users must be authenticated before booking an appointment.
* ✅ **Appointment Confirmation** — View confirmation details after successfully booking.
* 📋 **Appointment Management** — Keep track of booked appointments.

### 🩺 Doctor Dashboard

* 🔐 **Firebase Authentication** — Secure login and registration.
* 📊 **Dashboard Overview** — View appointment statistics and current appointment status.
* 📅 **Appointment Management** — Confirm, cancel, and manage appointments.
* 👥 **Patient Management** — View and search patients associated with appointments.
* 🕐 **Schedule Management** — Configure available working days and hours.
* 🔄 **Persistent Data** — Appointment and schedule information remains available after refreshing the application.

### 🔑 Role-Based Access

CarePlus separates functionality based on the user's role, providing dedicated experiences for different types of users.

* **Patient** — Browse doctors and book appointments.
* **Doctor** — Manage appointments, patients, and schedules.
* **Admin** — Access administrative functionality.

## 🛠️ Tech Stack

| Technology                  | Purpose                             |
| --------------------------- | ----------------------------------- |
| **React**                   | Frontend application                |
| **JavaScript**              | Application logic and functionality |
| **Tailwind CSS**            | Responsive UI styling               |
| **Vite**                    | Development and build tool          |
| **React Router**            | Client-side routing                 |
| **Firebase Authentication** | User authentication                 |
| **Firebase Firestore**      | Database and appointment data       |
| **Lucide React**            | Icons                               |
| **Local Storage**           | Client-side data persistence        |


## 🧩 Application Architecture

The project is organized into reusable React components and page-level features.

```text
src/
├── assets/
├── components/
├── context/
├── layouts/
├── lib/
└── pages/
    ├── admin/
    ├── doctor/
    ├── patient/
    ├── About.jsx
    ├── BookAppointment.jsx
    ├── Contact.jsx
    ├── Doctors.jsx
    ├── Home.jsx
    ├── Login.jsx
    ├── Register.jsx
    ├── Schedule.jsx
    └── SignUp.jsx
```


### 🏠 Home Page

![Home Page](./src/assets/photos/scr.png)

### 👨‍⚕️ Doctors Directory

![Doctors Page](./src/assets/photos/do.png)

### 📅 Schedule Management

![Schedule Page](./src/assets/photos/sc.png)


### 1. Clone the repository

```bash
git clone https://github.com/nimoali4147-rgb/CarePlus-Clinic.git
```

### 2. Navigate to the project

```bash
cd CarePlus-Clinic
```

### 3. Install dependencies

```bash
npm install
```


### 5. Start the development server

```bash
npm run dev
```

## 🔐 Authentication & Data

CarePlus uses **Firebase Authentication** for user authentication and **Firestore** for storing application data such as appointments and user information.

## 💡 What I Learned

Through building CarePlus, I gained practical experience with:

* Building responsive interfaces with React and Tailwind CSS
* Managing application state in React
* Implementing client-side routing with React Router
* Working with Firebase Authentication
* Working with Cloud Firestore
* Creating role-based user experiences
* Building appointment booking workflows
* Managing forms and user input
* Structuring a larger React application
* Deploying a React application


## 🔮 Future Improvements

Planned improvements include:

* Email notifications for appointment confirmations
* Doctor availability validation
* Improved appointment conflict prevention
* More advanced admin management
* Improved patient appointment history
* Additional accessibility improvements
* Enhanced dashboard analytics


## 👩‍💻 Developer

**Nimo Ali**

Software Engineering Student & Full-Stack Developer

Interested in building responsive web applications using **React, JavaScript, Python, Firebase, and modern web technologies**.

🔗 **GitHub:** https://github.com/nimoali4147-rgb/

🔗 **Live Project:** https://care-plus-clinic-eta.vercel.app/


