# TheatreFlix - Theatre Booking Application

## Description

TheatreFlix is a mobile theatre booking application.  
The application allows users to register, login, browse theatre shows, search for performances, make ticket reservations and view or cancel their reservations.

The project follows a distributed system architecture:

```txt
React Native Mobile Client → REST API → MariaDB Database
```

---

## Technologies Used

### Frontend
- React Native
- Expo
- Expo Router
- TypeScript

### Backend
- Node.js
- Express.js
- JSON Web Token (JWT)

### Database
- MariaDB
- SQL

### Tools
- VS Code
- Postman
- GitHub

---

## Application Features

- User registration
- User login
- JWT-based authentication
- Theatre listing
- Theatre details page
- Show listing
- Search functionality
- Ticket reservation
- Reservation history
- Cancel reservation
- Modern Netflix-style user interface

---

## Database Tables

The database includes the following tables:

- users
- theatres
- shows
- showtimes
- reservations

---

## REST API Endpoints

### Authentication

```txt
POST /register
POST /login
```

### Theatres

```txt
GET /theatres
```

### Shows

```txt
GET /shows
GET /showtimes
```

### Reservations

```txt
POST /reservations
GET /user/reservations
DELETE /reservations/:id
```

---

## How to Run the Project

### 1. Start the Backend

Open a terminal and run:

```bash
cd backend
npm install
node server.js
```

The backend server runs on:

```txt
http://localhost:5001
```

---

### 2. Start the Frontend

Open a second terminal and run:

```bash
cd frontend
npm install
npx expo start
```

The frontend runs on:

```txt
http://localhost:8081
```

---

## How the Application Works

1. The user opens the mobile application.
2. The user can register or login.
3. The application communicates with the backend through REST API requests.
4. The backend retrieves and stores data in MariaDB.
5. The user can browse shows and theatres.
6. The user can reserve tickets.
7. The user can view or cancel reservations.

---

## Project Structure

```txt
theatre-booking-app
│
├── backend
│   ├── server.js
│   ├── db.js
│   └── package.json
│
├── frontend
│   ├── app
│   ├── package.json
│   └── assets
│
└── README.md
```

---

## Conclusion

TheatreFlix demonstrates the communication between a React Native frontend, a Node.js REST API backend and a MariaDB database.  
The application supports core theatre booking functionality such as login, search, ticket reservation and reservation cancellation.

---

## Author

Student Project - Theatre Booking System