const express = require("express");
const { getAllResponses, updateResponseStatus } = require("../controllers/adminController");

const router = express.Router();

router.get("/responses", getAllResponses); // Fetch responses with search/filter
router.post("/responses/update", updateResponseStatus); // Update response status

module.exports = router;
