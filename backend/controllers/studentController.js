const db = require("../config/db");


const registerStudent = (req, res) => {
  const {
    student_name,
    gender,
    parent_name,
    email_id,
    contact_no,
    grade_level,
    board,
    school_name,
    subjects,
    address,
    how_did_you_know_about_us,
  } = req.body;


  if (
    !student_name ||
    !gender ||
    !parent_name ||
    !email_id ||
    !contact_no ||
    !grade_level ||
    !board ||
    !school_name ||
    !subjects ||
    !address ||
    !how_did_you_know_about_us
  ) {
    return res.status(400).send("All fields are required.");
  }

  const query = `
    INSERT INTO StudentRegistration (
      student_name, gender, parent_name, email_id, contact_no, grade_level, board, school_name, subjects, address, how_did_you_know_about_us
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      student_name,
      gender,
      parent_name,
      email_id,
      contact_no,
      grade_level,
      board,
      school_name,
      subjects,
      address,
      how_did_you_know_about_us,
    ],
    (err, result) => {
      if (err) {
        console.error("Error inserting data:", err);
        return res.status(500).send("Failed to register student.");
      }
      res.status(201).send("Student registered successfully.");
    }
  );
};

// Fetch All Students
const getAllStudents = (req, res) => {
  const query = "SELECT * FROM StudentRegistration";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching students:", err);
      return res.status(500).send("Failed to fetch students.");
    }
    res.status(200).json(results);
  });
};

module.exports = { registerStudent, getAllStudents };
