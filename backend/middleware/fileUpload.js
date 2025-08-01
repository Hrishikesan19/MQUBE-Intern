const multer = require("multer");
const path = require("path");

// Configure storage for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/"); // Ensure the "uploads" folder exists
  },
  filename: (req, file, cb) => {
    const fullName = req.body.full_name || "unknown"; // Retrieve full_name from request body or use "unknown" as fallback
    const sanitizedFullName = fullName.replace(/[^a-zA-Z0-9]/g, "_"); // Sanitize the name to avoid issues with special characters
    cb(null, `${sanitizedFullName}-${Date.now()}-${file.originalname}`); // Generate file name with full_name, timestamp, and original name
  },
});

// Initialize multer with the storage configuration
const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB size limit
  fileFilter: (req, file, cb) => {
    // Allowed file types
    const allowedTypes = [
      "application/pdf", 
      "image/jpeg", 
      "image/png", 
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true); // Accept the file
    } else {
      // Reject file with a meaningful error
      cb(
        new Error(
          `Invalid file type: ${file.mimetype}. Only PDF, images (JPEG/PNG), and Word documents are allowed.`
        ),
        false
      );
    }
  },
});

// Export middleware for use in routes
module.exports = upload;
