# My Course RESTful API

A secure RESTful API for an e-learning platform built with **Node.js**, **Express**, and **MySQL**. This project features robust JWT authentication, email verification, and dynamic course management.

## 🚀 Overview
This project provides a backend infrastructure for "My Course," enabling secure user onboarding and course discovery. It implements high-standard security practices, including password hashing, account activation via email, and protected routes using Bearer tokens.

## 🛠️ Tech Stack
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database & ORM**: MySQL & Sequelize
* **Security**: JWT (JSON Web Token), Bcrypt, & Crypto
* **Utilities**: Multer (File Upload) & Nodemailer (Email Service)

## 📋 Features
* **Secure Authentication**: User registration with Bcrypt hashing and JWT-based login.
* **Email Activation**: Automated account activation links sent via Nodemailer.
* **Input Validation**: Strict validation for registration and login data using custom middleware.
* **Course Discovery**: Dynamic course searching by keywords and filtering by topic.
* **Profile Management**: Secure profile data retrieval and photo upload functionality.
* **CORS Protection**: Restricts access to authorized origins for better security.

## 🛣️ API Endpoints

### Authentication
* `POST /api/register` - Register a new user with validation.
* `GET /api/verify-email?token=...` - Activate account via email token.
* `POST /api/login` - Authenticate user and receive JWT.

### User Profile (Protected)
* `GET /api/profile` - Retrieve current user profile.
* `PATCH /api/upload` - Upload/update profile picture.

### Courses
* `GET /api/courses` - List all courses with search/sort options.
* `GET /api/courses/:topic` - Filter courses by specific category.

## ⚙️ Environment Variables
Create a `.env` file in your root directory and configure the following variables:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=my_course_db

# Email Configuration (e.g., Mailtrap)
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_SECURE=false
EMAIL_USER=your_user
EMAIL_PASS=your_pass

# Security & Server
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
SERVER_PORT=3000
```

## 📂 Project Structure
```
├── config/      # Database and mailer configurations
├── controllers/ # Application logic for auth, products, and users
├── middlewares/ # Security, validation, and file upload handlers
├── models/      # Sequelize database models
├── routes/      # API endpoint definitions
└── uploads/     # Storage for user profile images
```