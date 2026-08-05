const About = require("../models/About");

// Get About
const getAbout = async (req, res) => {

    try {

        const about = await About.findOne();

        res.status(200).json(about);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Create or Update About
const createAbout = async (req, res) => {

    try {

        let about = await About.findOne();

        if (about) {

            about = await About.findByIdAndUpdate(

                about._id,

                req.body,

                {
                    new: true
                }

            );

            return res.json({
                message: "About Updated Successfully",
                about
            });

        }

        about = await About.create(req.body);

        res.status(201).json({
            message: "About Created Successfully",
            about
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getAbout,
    createAbout
};