const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); 

const app = express();
app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

mongoose.connect(uri)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Schema
const StudentSchema = new mongoose.Schema({
    name: String,
    email: String,
    course: String
});

const Student = mongoose.model("Student", StudentSchema);

// POST /api/students/register
app.post("/api/students/register", async (req, res) => {
    const { name, email, course } = req.body;
    try {
        const student = new Student({ name, email, course });
        await student.save();
        res.status(201).json({ message: "Student registered successfully", student });
    } catch (error) {
        console.error("Error registering student:", error);
        res.status(500).json({ message: "Error registering student", error });
    }
});

// GET /api/students
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        console.error("Error fetching students:", error);
        res.status(500).json({ message: "Error fetching students", error });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
