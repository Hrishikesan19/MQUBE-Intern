const db = require("../config/db");
const multer = require("../middleware/fileUpload"); 

const registerTeacher = (req, res) => {

  multer.fields([
    { name: "resume_path", maxCount: 1 },
    { name: "identity_proof", maxCount: 1 },
    { name: "highest_degree", maxCount: 1 }
  ])(req, res, (err) => {
    if (err) {
      console.error("Error uploading file:", err);
      return res.status(500).send("Error uploading file(s).");
    }

    const {
      full_name,
      qualification,
      subjects,
      experience_years,
      experience_months,
      email_id,
      contact_no,
      whatsapp_no,
      skype_id,
      address,
      high_speed_net_connection,
      ready_to_work_early,
      working_hours,
      digital_pen,
      how_did_you_know_about_us,
      agree_to_terms_conditions
    } = req.body;

    if (!full_name || !qualification || !email_id || !contact_no) {
      return res.status(400).send("Required fields are missing.");
    }

    const query = `
      INSERT INTO teachers (
        full_name, qualification, subjects, experience_years, experience_months, 
        email_id, contact_no, whatsapp_no, skype_id, address, 
        high_speed_net_connection, ready_to_work_early, working_hours, 
        digital_pen, resume_path, identity_proof, highest_degree, 
        how_did_you_know_about_us, agree_to_terms_conditions
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const teacherData = [
      full_name,
      qualification,
      subjects,
      experience_years,
      experience_months,
      email_id,
      contact_no,
      whatsapp_no,
      skype_id,
      address,
      high_speed_net_connection,
      ready_to_work_early,
      working_hours,
      digital_pen,
      req.files["resume_path"] ? req.files["resume_path"][0].path : null,
      req.files["identity_proof"] ? req.files["identity_proof"][0].path : null,
      req.files["highest_degree"] ? req.files["highest_degree"][0].path : null,
      how_did_you_know_about_us,
      agree_to_terms_conditions
    ];

    db.query(query, teacherData, (err, result) => {
      if (err) {
        console.error("Error inserting teacher data:", err);
        return res.status(500).send("Failed to register teacher.");
      }

      res.status(201).send("Teacher registered successfully.");
    });
  });
};


const getAllTeachers = (req, res) => {
  const query = "SELECT * FROM teachers";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching teachers:", err);
      return res.status(500).send("Failed to fetch teachers.");
    }
    res.status(200).json(results);
  });
};

module.exports = { registerTeacher, getAllTeachers };
