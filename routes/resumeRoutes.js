const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");

const {
    uploadResume,
    getResume
} = require("../controllers/resumeController");

router.post(
    "/",
    protect,
    upload.single("resume"),
    uploadResume
);

router.get("/", getResume);

module.exports = router;