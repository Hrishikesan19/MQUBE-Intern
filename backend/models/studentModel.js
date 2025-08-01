const db = require("../config/db");


const createStudentTable = `
CREATE TABLE IF NOT EXISTS StudentRegistration (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(255) NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    parent_name VARCHAR(255) NOT NULL,
    email_id VARCHAR(255) UNIQUE NOT NULL,
    contact_no VARCHAR(15),
    grade_level VARCHAR(50),
    board VARCHAR(50),
    school_name VARCHAR(255),
    subjects TEXT,
    address TEXT,
    how_did_you_know_about_us VARCHAR(255)
);
`;

db.query(createStudentTable, (err) => {
  if (err) {
    console.error("Error creating table:", err.stack);
  } else {
    console.log("StudentRegistration table is ready.");
  }
});

module.exports = db;
