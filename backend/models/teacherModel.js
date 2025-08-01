const db = require("../config/db"); 


const addTeacher = (teacherData, callback) => {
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
    resume_path,
    identity_proof_path,
    highest_degree_path,
    how_did_you_know_about_us,
    agree_to_terms_conditions,
  } = teacherData;

  const query = `
    INSERT INTO teachers (
      full_name, qualification, subjects, experience_years, experience_months, 
      email_id, contact_no, whatsapp_no, skype_id, address, 
      high_speed_net_connection, ready_to_work_early, working_hours, 
      digital_pen, resume_path, identity_proof_path, highest_degree_path, 
      how_did_you_know_about_us, agree_to_terms_conditions
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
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
    resume_path,
    identity_proof_path,
    highest_degree_path,
    how_did_you_know_about_us,
    agree_to_terms_conditions,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Error inserting teacher data:", err);
      return callback(err, null);
    }
    callback(null, result);
  });
};


const getAllTeachers = (callback) => {
  const query = "SELECT * FROM teachers";

  db.query(query, (err, result) => {
    if (err) {
      console.error("Error fetching teachers:", err);
      return callback(err, null);
    }
    callback(null, result);
  });
};


module.exports = { addTeacher, getAllTeachers };
