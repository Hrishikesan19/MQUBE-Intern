const express = require("express");
const router = express.Router();


const { registerFreeDemo, verifyEmail, getAllFreeDemos } = require("../controllers/freeDemoController");


router.post("/register", registerFreeDemo);
router.post("/verify-email", verifyEmail);
router.get("/all", getAllFreeDemos);

module.exports = router;
