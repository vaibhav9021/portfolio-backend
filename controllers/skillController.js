const Skill = require("../models/Skill");

// GET All Skills
const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find();
        res.status(200).json(skills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CREATE Skill
const createSkill = async (req, res) => {
    try {
        const skill = await Skill.create(req.body);
        res.status(201).json(skill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE Skill
const updateSkill = async (req, res) => {
    try {
        const skill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(skill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE Skill
const deleteSkill = async (req, res) => {
    try {
        await Skill.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Skill Deleted Successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getSkills,
    createSkill,
    updateSkill,
    deleteSkill
};