const adminModel = require("../models/adminModel");

// Fetch all responses with search and filter
const getAllResponses = (req, res) => {
  const { search, filter, table } = req.query;

  if (!table || !["FreeDemo", "StudentRegistration"].includes(table)) {
    return res.status(400).send("Invalid table name.");
  }

  adminModel.fetchResponses(table, search, filter, (err, results) => {
    if (err) {
      console.error("Error fetching data:", err);
      return res.status(500).send("Failed to fetch data.");
    }
    res.status(200).json(results);
  });
};

// Update response status (Approve/Reject/Delete)
const updateResponseStatus = (req, res) => {
  const { table, id, action } = req.body;

  if (!table || !["FreeDemo", "StudentRegistration"].includes(table)) {
    return res.status(400).send("Invalid table name.");
  }

  if (!id || !["approve", "reject", "delete"].includes(action)) {
    return res.status(400).send("Invalid request parameters.");
  }

  adminModel.updateResponseStatus(table, id, action, (err, result) => {
    if (err) {
      console.error("Error updating status:", err);
      return res.status(500).send("Failed to update status.");
    }
    res.status(200).send("Action performed successfully.");
  });
};

module.exports = { getAllResponses, updateResponseStatus };
