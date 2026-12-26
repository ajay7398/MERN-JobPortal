# Job Portal – Full Stack Web Application

A full‑stack **Job Portal** application that connects **Job Seekers** and **Employers**. Employers can post and manage job listings, while job seekers can browse jobs, apply, and manage their profiles. The project is built with a **React frontend** and a **Node.js (Express) backend** with **MongoDB** as the database.

---

## 📌 Features

### 👤 Authentication & Security

* User registration and login
* Role‑based access (Job Seeker / Employer)
* JWT‑based authentication with cookies
* Password hashing using **bcryptjs**

### 🧑‍💼 Job Seeker Features

* Create and manage job seeker profile
* Browse available jobs
* Apply for jobs
* View applied jobs
* Resume upload functionality
* Secure account management

### 🏢 Employer Features

* Create and manage employer profile
* Post new job listings
* Edit and delete job postings
* View applicants for posted jobs

### 🌐 General

* RESTful API design
* CORS enabled for frontend–backend communication
* Environment‑based configuration using dotenv
* File uploads handled with Multer
* Cloudinary used for file storing
* Clean separation of frontend and backend

---

## 🛠 Tech Stack

### Frontend

* **React (v19)**
* **React Router DOM** – Routing
* **Axios** – API requests
* **React Context – state management
* **Tailwind CSS** – Styling
* **React Toastify** – Notifications
* **Headless UI & Hero Icons** – UI components

### Backend

* **Node.js**
* **Express.js (v5)**
* **MongoDB** – Database
* **jsonwebtoken (JWT)** – Authentication
* **bcryptjs** – Password hashing
* **cookie-parser** – Cookie handling
* **multer** – File uploads


---

## 📁 Project Structure

```
Job portal/
│
├── backend/
│   ├── router/            # API routes
│   ├── middleware/        # Auth & security middleware
│   ├── server.js          # Express app entry point
│   ├── package.json
│   └── .env               # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── context/       # Context providers
│   │   ├── services/      # API service layer
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** directory:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=job_portal
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

---

## 🧪 Testing

Currently, no automated tests are included.

You can manually test APIs using:

* Postman
* Thunder Client

---

## 📈 Future Improvements

* Job recommendations
* Admin dashboard
* Notifications system
* Automated testing (Jest / Cypress)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a Pull Request

---

⭐ If you find this project helpful, don’t forget to give it a star on GitHub!