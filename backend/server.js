const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require('dotenv').config();



// Import Routes
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const freeDemoRoutes = require("./routes/freeDemoRoutes"); // Make sure this is included

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API Routes
app.use("/api/students", studentRoutes);  // Student routes
app.use("/api/teachers", teacherRoutes);
app.use("/api/freedemo", freeDemoRoutes);  // This line is important!

// Start Server
app.listen(5001, () => {
  console.log("Backend server running on http://localhost:5001");
});
