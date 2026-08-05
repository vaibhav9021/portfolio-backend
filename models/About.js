const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema({

    name: String,

    profession: String,

    description: String,

    image: String,

    resume: String

});

module.exports = mongoose.model("About", aboutSchema);