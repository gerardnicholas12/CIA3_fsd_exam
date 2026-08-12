const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Name must contain at least 3 characters"]
    },

    registrationNo: {
        type: String,
        required: [true, "Registration number is required"],
        unique: true
    },

    className: {
        type: String,
        required: [true, "Class is required"]
    },

    ProjectStatus: {
        type: String,
        required: [true, "Status is required"],
        enum: ["Proposed", "In Progress", "Completed"]
    },

    ProjectTitle: {
        type: String,
        required: [true, "Project title is required"]
    },

    TechnologyUsed: {
        type: String,
        required: [true, "Technology used is required"]
    },
    GuideName:{
        type: String,
        required: [true, "Guide name is required"]
    },
    SubmissionDate: {
        type: Date,
        required: [true, "Submission date is required"]
    }


});

module.exports = mongoose.model("Student", studentSchema);