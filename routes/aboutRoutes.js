const protect = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const {
    getAbout,
    createAbout
} = require("../controllers/aboutController");

router.get("/", getAbout);

router.post("/", protect, createAbout);

module.exports = router;