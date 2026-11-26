# 🌸 Lotus – Room Booking & Hotel Management System

Lotus is a full-stack room booking and hotel management web application that allows users to explore rooms, make reservations, manage their bookings, and complete payments through Stripe in test mode. It also features an admin dashboard for managing rooms, users, and reservations.

## ✨ Features

### 👤 User Features
- **User Authentication:** User registration and login.
- **Room Browsing:** Explore available rooms and view room details.
- **Room Booking:** Select rooms and make reservations.
- **Booking Management:** View and manage booking information.
- **User Profile:** Access and manage personal account details.
- **Booking Confirmation:** Display successful booking details.

### 💳 Payment Integration
- **Stripe Payment Gateway:** Integrated Stripe for room booking payments.
- **Test Mode:** Simulate payment transactions without processing real payments.
- **Payment Testing:** Test successful and declined payment scenarios.
- **Payment Confirmation:** Handle payment results within the booking workflow.

### 🛠️ Admin Features
- **Admin Dashboard:** Centralized hotel management interface.
- **Room Management:** Add and view room details.
- **Booking Management:** View and monitor customer reservations.
- **User Management:** View registered users.

### 📱 Additional Features
- Responsive user interface.
- Reusable React components.
- Navigation and dedicated About section.
- Booking success and error handling pages.

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Payment Gateway | Stripe (Test Mode) |
| API Architecture | REST API |
| Package Manager | npm |

## 📁 Project Structure

```text
Lotus/
│
├── BackEnd/
│   ├── models/
│   │   ├── booking.js
│   │   ├── room.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── bookingsRoute.js
│   │   ├── roomsRoute.js
│   │   └── usersRoute.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── db.js
│   ├── server.js
│   ├── room.json
│   ├── rooms.json
│   ├── package.json
│   └── package-lock.json
│
└── FrontEnd/
    ├── public/
    │
    ├── src/
    │   ├── AdminDetails/
    │   │   ├── Addroom.jsx
    │   │   ├── Adminscreen.jsx
    │   │   ├── Bookings.jsx
    │   │   ├── Rooms.jsx
    │   │   └── Users.jsx
    │   │
    │   ├── components/
    │   │   ├── About.jsx
    │   │   ├── Error.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Home.jsx
    │   │   ├── Navigation.jsx
    │   │   ├── Room.jsx
    │   │   └── Success.jsx
    │   │
    │   ├── screens/
    │   │   ├── Bookingscreen.jsx
    │   │   ├── Homescreen.jsx
    │   │   ├── Loginscreen.jsx
    │   │   ├── Profilescreen.jsx
    │   │   └── Registerscreen.jsx
    │   │
    │   ├── styles/
    │   ├── App.css
    │   ├── App.js
    │   ├── App.test.js
    │   ├── index.css
    │   ├── index.js
    │   ├── logo.svg
    │   ├── reportWebVitals.js
    │   └── setupTests.js
    │
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── README.md
```

## 🚀 Getting Started

Follow these instructions to run Lotus locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB](https://www.mongodb.com/) or MongoDB Atlas account
- [Stripe](https://stripe.com/) account for test-mode payments

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd Lotus
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd BackEnd
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `BackEnd` directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
STRIPE_SECRET_KEY=your_stripe_test_secret_key
```

Use the exact environment variable names expected by your backend implementation.

Start the backend server:

```bash
npm start
```

Alternatively, if no start script is configured:

```bash
node server.js
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd Lotus/FrontEnd
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will be available at the local development URL displayed in your terminal.

## 🏗️ Backend Architecture

The backend follows a modular structure that separates application logic, database models, and API routes.

| Layer | Files | Responsibility |
|---|---|---|
| Entry Point | `server.js` | Initializes and starts the Express server |
| Database | `db.js` | Establishes the database connection |
| Models | `models/` | Defines booking, room, and user schemas |
| Routes | `routes/` | Handles room, booking, and user API requests |
| Sample Data | `room.json`, `rooms.json` | Provides sample room data |

## 💳 Stripe Payment Integration

Lotus integrates Stripe to simulate room booking payments in test mode.

- Uses Stripe test API credentials.
- Supports simulated payment transactions.
- Allows testing payment success and failure scenarios.
- Does not process real monetary transactions.

For testing, refer to the official [Stripe Testing Documentation](https://docs.stripe.com/testing).

## 🔐 Security

- Store database credentials and Stripe secret keys in environment variables.
- Never commit `.env` files or sensitive credentials to GitHub.
- Keep `node_modules` and generated build files out of version control.
- Use Stripe test credentials during development.

## 🔮 Future Enhancements

- Live Stripe payment integration.
- Advanced room search and filtering.
- Email notifications for booking confirmations.
- Improved room availability management.
- Admin analytics and reporting.
- Booking history and enhanced user experience.

## 👨‍💻 Author

**Ganapathi Kamath**

---

⭐ If you find this project useful, consider giving it a star!