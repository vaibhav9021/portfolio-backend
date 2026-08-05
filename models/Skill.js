const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    icon: String,

    level: {
        type: Number,
        min: 0,
        max: 100
    }

});

module.exports = mongoose.model("Skill", skillSchema);