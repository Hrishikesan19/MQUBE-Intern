const db = require("../config/db");

// Function to fetch responses from the specified table with optional search and filter
const fetchResponses = (table, search, filter, callback) => {
  let query = `SELECT * FROM ${table}`;
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push(`(full_name LIKE ? OR email LIKE ?)`);
    params.push(`%${search}%`, `%${search}%`);
  }

  if (filter) {
    conditions.push(`status = ?`);
    params.push(filter);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  db.query(query, params, callback);
};

// Function to update the status of a response (approve/reject/delete)
const updateResponseStatus = (table, id, action, callback) => {
  let query = "";
  let params = [];

  if (action === "delete") {
    query = `DELETE FROM ${table} WHERE id = ?`;
    params = [id];
  } else {
    const status = action === "approve" ? "Approved" : "Rejected";
    query = `UPDATE ${table} SET status = ? WHERE id = ?`;
    params = [status, id];
  }

  db.query(query, params, callback);
};

module.exports = { fetchResponses, updateResponseStatus };
