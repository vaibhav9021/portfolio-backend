const Contact = require("../models/Contact");

// ==========================
// Send Contact Message
// ==========================

const createContact = async (req, res) => {

    try {

        const { name, email, subject, message } = req.body;

        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            message: "Message Sent Successfully",
            contact
        });

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================
// Get All Messages
// ==========================

const getContacts = async (req, res) => {

    try {

        const contacts = await Contact.find().sort({
            createdAt: -1
        });

        res.status(200).json(contacts);

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================
// Delete Message
// ==========================

const deleteContact = async (req, res) => {

    try {

        await Contact.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Message Deleted Successfully"
        });

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createContact,
    getContacts,
    deleteContact
};