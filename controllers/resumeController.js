const path = require("path");

const uploadResume = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({
                message: "Please upload a PDF"
            });

        }

        res.status(200).json({
            success: true,
            message: "Resume Uploaded Successfully"
        });

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getResume = async (req, res) => {

    try {

        res.download(
            path.join(__dirname, "../uploads/resume.pdf")
        );

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    uploadResume,
    getResume
};