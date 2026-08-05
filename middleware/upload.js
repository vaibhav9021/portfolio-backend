const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, "resume.pdf");
    }

});

const upload = multer({

    storage,

    fileFilter: (req, file, cb) => {

        if (path.extname(file.originalname) !== ".pdf") {
            return cb(new Error("Only PDF files are allowed"));
        }

        cb(null, true);

    }

});

module.exports = upload;