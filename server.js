// ============================================================
// CINEBOOK BACKEND API SERVER
// Connects Frontend (HTML/JS) to MySQL Database
// ============================================================

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve HTML files

// ============================================================
// DATABASE CONNECTION
// Update password if yours is different!
// ============================================================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234", // <-- PUT YOUR MYSQL PASSWORD HERE (leave empty if none)
  database: "CineBookDB",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    console.log("💡 Make sure MySQL is running and password is correct!");
  } else {
    console.log("✅ Connected to CineBookDB MySQL Database");
  }
});

// ============================================================
// API ENDPOINTS
// ============================================================

// --- SIGNUP ---
app.post("/api/signup", (req, res) => {
  const { username, email, password, fullname, phone } = req.body;

  const sql = `INSERT INTO Users (Username, Email, PasswordHash, FullName, PhoneNumber, Role) 
                 VALUES (?, ?, ?, ?, ?, 'User')`;

  db.query(
    sql,
    [username, email, password, fullname || "", phone || ""],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({
            success: false,
            message: "Username or email already exists",
          });
        }
        return res.status(500).json({ success: false, message: err.message });
      }
      console.log(`✅ New user registered: ${username}`);
      res.json({
        success: true,
        message: "User registered successfully",
        userId: result.insertId,
      });
    },
  );
});

// --- LOGIN ---
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const sql = `SELECT UserID, Username, FullName, Role FROM Users 
                 WHERE Username = ? AND PasswordHash = ?`;

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (results.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }
    console.log(`✅ User logged in: ${username}`);
    res.json({ success: true, user: results[0] });
  });
});

// --- GET MOVIES ---
app.get("/api/movies", (req, res) => {
  const sql = `SELECT * FROM Movies WHERE IsActive = TRUE`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, movies: results });
  });
});

// --- GET TICKET TYPES (Factory Method Data) ---
app.get("/api/ticket-types", (req, res) => {
  const sql = `SELECT * FROM TicketTypes WHERE IsActive = TRUE`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    console.log("📦 Fetched ticket types from database (Factory Method)");
    res.json({ success: true, ticketTypes: results });
  });
});

// --- CREATE BOOKING ---
app.post("/api/bookings", (req, res) => {
  const { userId, showtimeId, seats, ticketTypeId, totalAmount } = req.body;

  const sql = `INSERT INTO Bookings (UserID, ShowtimeID, TotalSeats, TotalAmount, BookingStatus, PaymentStatus) 
                 VALUES (?, ?, ?, ?, 'Pending', 'Pending')`;

  db.query(
    sql,
    [userId || 1, showtimeId || 1, seats.length, totalAmount],
    (err, result) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }

      const bookingId = result.insertId;
      console.log(`✅ Booking created: #${bookingId}`);

      // Log to AuditLog (Observer Pattern demonstration)
      const auditSql = `INSERT INTO AuditLog (EntityType, EntityID, Action, NewValue) 
                          VALUES ('Booking', ?, 'BookingCreated', ?)`;
      db.query(auditSql, [bookingId, JSON.stringify({ seats, totalAmount })]);

      res.json({ success: true, bookingId: bookingId });
    },
  );
});

// --- GET USERS (For testing) ---
app.get("/api/users", (req, res) => {
  const sql = `SELECT UserID, Username, Email, FullName, Role, CreatedAt FROM Users`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, users: results });
  });
});

// ============================================================
// START SERVER
// ============================================================
app.listen(PORT, () => {
  console.log("");
  console.log("🎬 =============================================");
  console.log("   CINEBOOK SERVER RUNNING");
  console.log("🎬 =============================================");
  console.log(`   Open: http://localhost:${PORT}/home.html`);
  console.log("");
});
