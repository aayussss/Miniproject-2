import express from 'express';
import Student from '../models/Student.js';

const router = express.Router();

// CREATE operation - Add new student
router.post('/', async (req, res) => {
  try {
    const student = new Student({
      studentId: req.body.studentId,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      program: req.body.program,
      gpa: req.body.gpa
    });
    
    const savedStudent = await student.save();
    
    res.json({
      success: true,
      message: 'Student created successfully',
      data: savedStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
});

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
});

export default router;