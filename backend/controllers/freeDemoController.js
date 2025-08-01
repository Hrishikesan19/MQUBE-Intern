const db = require("../config/db");
const nodemailer = require("nodemailer");
const crypto = require("crypto"); 
require('dotenv').config();


const transporter = nodemailer.createTransport({
  service: "gmail",  
  auth: {
    user: process.env.EMAIL_USER,  
    pass: process.env.EMAIL_PASSWORD
  },
});


const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000);  
};


const registerFreeDemo = (req, res) => {
  const { full_name, gender, email, contact_no, whatsapp_no, board, grade, address } = req.body;


  if (!full_name || !gender || !email || !contact_no || !whatsapp_no || !board || !grade || !address) {
    console.log("Error: Missing required fields in request body");
    return res.status(400).send("All fields are required.");
  }

  console.log("Received data:", req.body);


  const verificationCode = generateVerificationCode();


  const verificationExpiry = new Date(Date.now() + 10 * 60 * 1000);  


  const query = `
    INSERT INTO FreeDemo (
      full_name, gender, email, contact_no, whatsapp_no, board, grade, address, verification_code, verification_expiry
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [
    full_name, gender, email, contact_no, whatsapp_no, board, grade, address, verificationCode, verificationExpiry
  ], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Failed to register for Free Demo.");
    }

    console.log("Registration successful:", result);


    const emailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Email Verification for Free Demo",
      text: `Your verification code is: ${verificationCode}.`,
    };


    transporter.sendMail(emailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return res.status(500).send("Failed to send verification email.");
      }

      console.log("Verification email sent:", info.response);
      res.status(201).send("Successfully registered for Free Demo. A verification code has been sent to your email.");
    });
  });
};


const verifyEmail = (req, res) => {
  const { email, verificationCode } = req.body;

  if (!email || !verificationCode) {
    return res.status(400).send("Email and verification code are required.");
  }


  const query = `
    SELECT * FROM FreeDemo WHERE email = ? AND verification_code = ? AND verification_expiry > NOW() LIMIT 1
  `;

  db.query(query, [email, verificationCode], (err, results) => {
    if (err) {
      console.error("Error fetching user with code:", err);
      return res.status(500).send("Failed to verify email.");
    }

    if (results.length === 0) {
      return res.status(404).send("Invalid or expired verification code.");
    }


    const updateQuery = "UPDATE FreeDemo SET is_verified = true WHERE email = ?";
    db.query(updateQuery, [email], (err, result) => {
      if (err) {
        console.error("Error updating verification status:", err);
        return res.status(500).send("Failed to update verification status.");
      }

      res.status(200).send("Email verified successfully.");
    });
  });
};


const getAllFreeDemos = (req, res) => {
  const query = "SELECT * FROM FreeDemo";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching free demos:", err);
      return res.status(500).send("Failed to fetch free demos.");
    }

    res.status(200).json(results);
  });
};

module.exports = { registerFreeDemo, verifyEmail, getAllFreeDemos };
