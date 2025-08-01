const db = require("../config/db");
require('dotenv').config();


const registerFreeDemo = (data, callback) => {
  const { 
    full_name, 
    gender, 
    email, 
    contact_no, 
    whatsapp_no, 
    board, 
    grade, 
    address, 
    verification_code, 
    verification_expiry 
  } = data;

  const query = `
    INSERT INTO FreeDemo (full_name, gender, email, contact_no, whatsapp_no, board, grade, address, verification_code, verification_expiry)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [
    full_name, gender, email, contact_no, whatsapp_no, board, grade, address, verification_code, verification_expiry
  ], (err, result) => {
    if (err) {
      console.error("Error inserting FreeDemo data:", err);
      return callback(err, null);
    }
    console.log("FreeDemo registered successfully with ID:", result.insertId);
    return callback(null, result);
  });
};


const findFreeDemoByEmail = (email, callback) => {
  const query = `SELECT * FROM FreeDemo WHERE email = ?`;

  db.query(query, [email], (err, results) => {
    if (err) {
      console.error("Error fetching FreeDemo by email:", err);
      return callback(err, null);
    }
    return callback(null, results[0]);
  });
};


const verifyFreeDemo = (email, callback) => {
  const query = `UPDATE FreeDemo SET is_verified = TRUE WHERE email = ?`;

  db.query(query, [email], (err, result) => {
    if (err) {
      console.error("Error updating verification status:", err);
      return callback(err, null);
    }
    return callback(null, result);
  });
};

module.exports = {
  registerFreeDemo,
  findFreeDemoByEmail,
  verifyFreeDemo,
};
