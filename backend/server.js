const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5001;
const SECRET_KEY = "theatre_secret_key";

// HOME
app.get("/", (req, res) => {
  res.send("Theatre Booking API Running");
});

// REGISTER
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).send("Missing fields");
  }

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err) => {
    if (err) {
      console.log("REGISTER ERROR:", err);
      return res.status(500).send("Registration error");
    }

    res.send("User registered successfully");
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.log("LOGIN ERROR:", err);
      return res.status(500).send("Login error");
    }

    if (results.length === 0) {
      return res.status(401).send("Invalid email or password");
    }

    const user = results[0];

    const token = jwt.sign(
      {
        id: user.user_id || user.id,
        email: user.email,
      },
      SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );

    res.json({
      message: "Login successful",
      token: token,
      user: user,
    });
  });
});

// THEATRES
app.get("/theatres", (req, res) => {
  const sql = "SELECT * FROM theatres";

  db.query(sql, (err, results) => {
    if (err) {
      console.log("THEATRES ERROR:", err);
      return res.status(500).send("Error fetching theatres");
    }

    res.json(results);
  });
});

// SHOWS + SHOWTIMES
app.get("/shows", (req, res) => {
  const sql = `
    SELECT
      shows.show_id,
      shows.title,
      shows.description,
      shows.duration,
      shows.age_rating,
      theatres.name AS theatre_name,
      showtimes.showtime_id,
      showtimes.show_date,
      showtimes.show_time,
      showtimes.price,
      showtimes.available_seats
    FROM shows
    JOIN theatres
      ON shows.theatre_id = theatres.theatre_id
    JOIN showtimes
      ON shows.show_id = showtimes.show_id
    ORDER BY shows.show_id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("SHOWS ERROR:", err);
      return res.status(500).send("Error fetching shows");
    }

    res.json(results);
  });
});

// SHOWTIMES
app.get("/showtimes", (req, res) => {
  const sql = `
    SELECT
      showtimes.*,
      shows.title
    FROM showtimes
    JOIN shows
      ON showtimes.show_id = shows.show_id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("SHOWTIMES ERROR:", err);
      return res.status(500).send("Error fetching showtimes");
    }

    res.json(results);
  });
});

// CREATE RESERVATION
app.post("/reservations", (req, res) => {
  const { showtime_id, seats } = req.body;

  const user_id = 1;

  if (!showtime_id || !seats) {
    return res.status(400).send("Missing showtime_id or seats");
  }

  const checkSql = `
    SELECT available_seats
    FROM showtimes
    WHERE showtime_id = ?
  `;

  db.query(checkSql, [showtime_id], (err, results) => {
    if (err) {
      console.log("CHECK SEATS ERROR:", err);
      return res.status(500).send("Database error");
    }

    if (results.length === 0) {
      return res.status(404).send("Showtime not found");
    }

    const availableSeats = results[0].available_seats;

    if (availableSeats < seats) {
      return res.status(400).send("Not enough seats available");
    }

    const insertSql = `
      INSERT INTO reservations
      (user_id, showtime_id, seats, reservation_date, status)
      VALUES (?, ?, ?, NOW(), ?)
    `;

    db.query(insertSql, [user_id, showtime_id, seats, "active"], (err) => {
      if (err) {
        console.log("RESERVATION INSERT ERROR:", err);
        return res.status(500).send("Reservation error");
      }

      const updateSql = `
        UPDATE showtimes
        SET available_seats = available_seats - ?
        WHERE showtime_id = ?
      `;

      db.query(updateSql, [seats, showtime_id], (err) => {
        if (err) {
          console.log("UPDATE SEATS ERROR:", err);
          return res.status(500).send("Seat update error");
        }

        res.send("Reservation created successfully");
      });
    });
  });
});

// USER RESERVATIONS
app.get("/user/reservations", (req, res) => {
  const user_id = 1;

  const sql = `
    SELECT
      reservations.reservation_id,
      reservations.seats,
      reservations.status,
      reservations.reservation_date,
      shows.title,
      showtimes.show_date,
      showtimes.show_time
    FROM reservations
    JOIN showtimes
      ON reservations.showtime_id = showtimes.showtime_id
    JOIN shows
      ON showtimes.show_id = shows.show_id
    WHERE reservations.user_id = ?
    ORDER BY reservations.reservation_id DESC
  `;

  db.query(sql, [user_id], (err, results) => {
    if (err) {
      console.log("USER RESERVATIONS ERROR:", err);
      return res.status(500).send("Error fetching reservations");
    }

    res.json(results);
  });
});

// CANCEL RESERVATION
app.delete("/reservations/:id", (req, res) => {
  const reservationId = req.params.id;

  const findSql = `
    SELECT reservation_id, showtime_id, seats
    FROM reservations
    WHERE reservation_id = ?
  `;

  db.query(findSql, [reservationId], (err, results) => {
    if (err) {
      console.log("FIND RESERVATION ERROR:", err);
      return res.status(500).send("Find reservation error");
    }

    if (results.length === 0) {
      return res.status(404).send("Reservation not found");
    }

    const reservation = results[0];

    const updateSeatsSql = `
      UPDATE showtimes
      SET available_seats = available_seats + ?
      WHERE showtime_id = ?
    `;

    db.query(
      updateSeatsSql,
      [reservation.seats, reservation.showtime_id],
      (err) => {
        if (err) {
          console.log("UPDATE CANCELLED SEATS ERROR:", err);
          return res.status(500).send("Seat update error");
        }

        const deleteSql = `
          DELETE FROM reservations
          WHERE reservation_id = ?
        `;

        db.query(deleteSql, [reservationId], (err) => {
          if (err) {
            console.log("DELETE RESERVATION ERROR:", err);
            return res.status(500).send("Delete error");
          }

          res.send("Reservation cancelled successfully");
        });
      }
    );
  });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});