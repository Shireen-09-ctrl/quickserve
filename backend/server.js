const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

console.log("🚀 QuickServe Backend Running");

// =====================
// CONFIG
// =====================
const JWT_SECRET = "quickserve_secret_key_123";

// OTP store
let otpStore = {};

// =====================
// TEST API
// =====================
app.get("/test", (req, res) => {
  res.send("API working fine ✅");
});

// =====================
// SEND OTP
// =====================
app.post("/send-otp", (req, res) => {
  const { phone } = req.body;

  const otp = Math.floor(1000 + Math.random() * 9000);
  otpStore[phone] = otp;

  console.log("📲 OTP:", phone, otp);

  res.json({
    success: true,
    message: "OTP sent (check console)"
  });
});

// =====================
// VERIFY OTP
// =====================
app.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] && otpStore[phone] == otp) {
    delete otpStore[phone];

    db.query(
      "INSERT IGNORE INTO customers (phone) VALUES (?)",
      [phone],
      (err) => {
        if (err) {
          return res.json({ success: false, message: "DB error ❌" });
        }

        const token = jwt.sign({ phone }, JWT_SECRET, {
          expiresIn: "7d"
        });

        res.json({
          success: true,
          message: "Login success 🎉",
          token
        });
      }
    );
  } else {
    res.json({
      success: false,
      message: "Invalid OTP ❌"
    });
  }
});

// =====================
// BOOK SERVICE
// =====================
app.post("/book-service", (req, res) => {
  const { phone, service } = req.body;

  db.query(
    "INSERT INTO bookings (customer_phone, service, status) VALUES (?, ?, 'pending')",
    [phone, service],
    (err) => {
      if (err) {
        return res.json({ success: false, message: "Booking failed ❌" });
      }

      res.json({
        success: true,
        message: "Booked successfully 🎉"
      });
    }
  );
});

// =====================
// GET BOOKINGS (VENDOR)
// =====================
app.get("/bookings", (req, res) => {
  db.query(
    "SELECT * FROM bookings ORDER BY id DESC",
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json([]);
      }

      res.json(result);
    }
  );
});

// =====================
// UPDATE BOOKING STATUS
// =====================
app.post("/update-booking", (req, res) => {
  const { id, status } = req.body;

  const allowed = ["accepted", "rejected", "completed"];

  if (!allowed.includes(status)) {
    return res.json({
      success: false,
      message: "Invalid status ❌"
    });
  }

  db.query(
    "UPDATE bookings SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) {
        return res.json({
          success: false,
          message: "Update failed ❌"
        });
      }

      res.json({
        success: true,
        message: "Updated successfully ✔"
      });
    }
  );
});

// =====================
// VENDOR LOGIN
// =====================
app.post("/vendor-login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM vendors WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) {
        return res.json({ success: false, message: "DB error ❌" });
      }

      if (result.length > 0) {
        const token = jwt.sign(
          { vendor: username },
          JWT_SECRET,
          { expiresIn: "7d" }
        );

        res.json({
          success: true,
          message: "Vendor login success 🎉",
          token
        });
      } else {
        res.json({
          success: false,
          message: "Invalid credentials ❌"
        });
      }
    }
  );
});

// =====================
// VENDOR AUTH CHECK
// =====================
app.get("/vendor/me", (req, res) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.json({ success: false, message: "No token" });
  }

  try {
    const data = jwt.verify(token, JWT_SECRET);

    res.json({
      success: true,
      vendor: data
    });
  } catch (err) {
    res.json({
      success: false,
      message: "Invalid token"
    });
  }
});

// =====================
// START SERVER
// =====================
app.listen(5000, () => {
  console.log("🚀 Backend running on port 5000");
});