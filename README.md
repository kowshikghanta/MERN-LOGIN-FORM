# Premium MERN Stack Login & Validation System

A highly secure, responsive, and visually stunning full-stack Login & Registration system built using the **MERN** (MongoDB, Express, React, Node.js) stack. This project has been developed as an advanced, minimalist 30-minute assessment showing top-tier coding patterns, modern glassmorphic UI aesthetics, real-time client-side validation, password strength analytics, and JWT session handling.

---

## Key Features

### 🎨 Visuals & UX
- **Obsidian Dark Theme**: A deep space interface with vibrant neon accents and responsive styling.
- **Glassmorphic Cards**: Semi-transparent card overlays using CSS `backdrop-filter` and soft light reflections.
- **Interactive Ambient Canvas**: Smooth orbital drift effects with dynamic, blur-filtered glowing gradient bubbles.
- **Input Focus Glows**: Subtly floating and glowing input outline wrappers with inline SVG icons.
- **Card Shake Animation**: Immediate physical feedback when a validation error or server failure occurs.

### 🛡️ Real-Time Validations & Security
- **Smart Email Checks**: Instantly validates structure and format as the user types and on blur.
- **Live Password Strength Meter**: A 4-stage colorized indicator bar showing strength complexity (Weak, Medium, Strong) based on strict parameters.
- **Dynamic Checklists**: Green/gray indicators mapping compliance with criteria:
  - Minimum 6 characters
  - Contains uppercase & lowercase letters
  - Contains at least one digit
  - Contains a special symbol (e.g., `!@#$%^&*`)
- **Password Mismatch Warning**: Live checking of identity between Password and Confirm Password.
- **Cryptographic Hashing**: Automatic secure password hashing inside a Mongoose pre-save hook using `bcryptjs`.
- **JWT Authorization**: Signs secure JSON Web Tokens on successful login/registration.

### 💻 Developer Experience
- **Interactive JWT Visualizer**: Included on the post-login secure Dashboard. It splits the actual token string (`header.payload.signature`) into color-coordinated components (matching the standard `jwt.io` layout) and decodes the Base64 header and payload claims on-the-fly!
- **Unified Process Manager**: Bootstraps both services with a single terminal command using `concurrently`.

---

## Folder Structure

```text
Task 5/
├── package.json               # Root orchestrator and installation scripts
├── README.md                  # Comprehensive project documentation
├── backend/                   # Node.js + Express + Mongoose REST API
│   ├── .env                   # Environment configurations
│   ├── server.js              # Server entry point
│   ├── config/                # DB Configuration
│   │   └── db.js              # Mongoose DB connector
│   ├── controllers/           # Auth controllers
│   │   └── authController.js  # User login and registration handler
│   ├── models/                # Database models
│   │   └── User.js            # User mongoose schema with bcrypt hashes
│   └── routes/                # Route definitions
│       └── authRoutes.js      # Register & Login POST endpoints
└── frontend/                  # React + Vite Client Application
    ├── index.html             # Client HTML template
    ├── src/
    │   ├── main.jsx           # App mounting point
    │   ├── App.jsx            # Router and authentication view switcher
    │   ├── index.css          # Premium design tokens, animations, and typography
    │   └── components/        # Reusable view components
    │       ├── LoginForm.jsx  # Card for logging in + real-time input check
    │       ├── RegisterForm.jsx# Card for signing up + live password diagnostic checklist
    │       └── Dashboard.jsx  # Welcome portal + on-screen interactive JWT decoder
```

---

## Getting Started

### Prerequisites
- **Node.js**: Version 18 or above (Developed and tested on v23.6.1)
- **MongoDB**: A local MongoDB database instance running on the default port `27017` (or you can use MongoDB Atlas by replacing the connection string in `backend/.env`).

### Quick Installation

1. Navigate to the project root directory (`Task 5`):
   ```bash
   cd "d:\MERN STACK FINAL PROJECT\Task 5"
   ```

2. Run the unified installer command. This will download and configure all dependencies for the **root orchestrator**, the **backend API**, and the **frontend React app** in one go:
   ```bash
   npm run install-all
   ```

### Running the Application

Launch the full-stack MERN application concurrently:
```bash
npm run dev
```

This single command starts:
- The **Express REST API** on `http://localhost:5000`
- The **Vite React Client** on `http://localhost:5173`

Open **`http://localhost:5173`** in your browser to experience the application.

---

## Technical Details

### API Endpoint Reference
#### Register User
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "Password123!"
  }
  ```
- **Response** (201 Created):
  ```json
  {
    "_id": "60d0fe4f5311236168a109ca",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsIn..."
  }
  ```

#### Login User
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "Password123!"
  }
  ```
- **Response** (200 OK): Same as Register.
