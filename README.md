# StayHealthy – Medical Appointment Booking Website

## Project Overview

StayHealthy is a responsive medical appointment booking website built using React and JavaScript. It helps users explore doctors, register, log in and book medical appointments through a simple and user-friendly interface.

## Features

- Responsive navigation bar.
- User registration with Patient and Doctor roles.
- User login and logout functionality.
- Password hashing using bcrypt.
- JWT token generation during authentication.
- Protected appointment booking route.
- Browse available doctors and their specializations.
- Search and select doctors.
- Book appointments by selecting date and time.
- View and cancel appointments.
- Notification messages for user actions.
- Patient review and profile components.

## Technologies Used

**Frontend**
- React
- JavaScript
- React Router
- HTML5
- CSS3
- Lucide React Icons
- Vite

**Backend**
- Node.js
- Express.js
- bcryptjs
- JSON Web Token (JWT)
- JSON file storage for development

## Project Structure

```text
StayHealthy/
├── data/
│   └── users.json
├── screenshots/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── server.cjs
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/hasanraza2000/StayHealthy.git
cd StayHealthy
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Frontend

```bash
npm run dev -- --host 0.0.0.0
```

### 4. Start the Backend

Set a JWT secret and start the backend:

```bash
export JWT_SECRET="$(openssl rand -hex 32)"
node server.cjs
```

The backend runs on port 5000.

### 5. Create a Production Build

```bash
npm run build
```

## Authentication API

**Register User**

`POST /api/auth/register`

**Login User**

`POST /api/auth/login`

Both endpoints accept JSON request bodies.

Example registration data:

```json
{
  "role": "Patient",
  "name": "Test User",
  "email": "test@example.com",
  "password": "Test12345"
}
```

## Security Note

Passwords are hashed using bcryptjs. JWT tokens are generated for authentication. The current backend uses JSON file storage for development and educational demonstration purposes; it is not intended as a production database.

## Author

StayHealthy Project – Meta Front-End Developer learning project.

## License

Created for educational purposes.