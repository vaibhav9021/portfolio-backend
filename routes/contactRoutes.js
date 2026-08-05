const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {

    createContact,
    getContacts,
    deleteContact

} = require("../controllers/contactController");

// Public Route
router.post("/", createContact);

// Admin Routes
router.get("/", protect, getContacts);

router.delete("/:id", protect, deleteContact);

module.exports = router;