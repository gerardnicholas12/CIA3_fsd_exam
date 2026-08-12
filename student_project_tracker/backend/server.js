
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Student = require("./models/Student");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/StudentDB")
    .then(() => console.log("MongoDB Connected"))
    .catch((error) => console.log(error));


// CREATE Project
app.post("/students", async (req, res) => {

    try {

        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json(savedStudentProject);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// GET ALL STUDENTS Projects 
app.get("/students", async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// UPDATE STUDENT Project
app.put("/students/:id", async (req, res) => {

    try {

        const updatedStudent =
            await Student.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        res.json(updatedStudent);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// DELETE STUDENT Project
app.delete("/students/:id", async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "student deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// SERVER
app.listen(5000, () => {

    console.log("Server running on port 5000");

});