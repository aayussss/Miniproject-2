import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('=== SERVER STARTING ===');

const app = express();
app.use(express.json());

// SIMPLE INLINE ROUTES - No imports needed
const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  program: { type: String, required: true },
  gpa: { type: Number, required: true }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

// POST - Create student
app.post('/api/students', async (req, res) => {
  try {
    console.log('📨 POST request received');
    
    const student = new Student(req.body);
    const savedStudent = await student.save();
    
    console.log('✅ Student saved to MongoDB');
    
    res.json({
      success: true,
      message: 'Student created successfully!',
      data: savedStudent
    });
  } catch (error) {
    console.log('❌ Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error: ' + error.message
    });
  }
});

// GET - All students
app.get('/api/students', async (req, res) => {
  try {
    console.log('📨 GET request received');
    const students = await Student.find();
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error: ' + error.message
    });
  }
});

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://aayushrasaili:aayushrasaili@cluster0.ugat6jw.mongodb.net/studentdb';

console.log('🔗 Connecting to MongoDB...');

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log(' Connected to MongoDB Atlas!');
    console.log(' Database: studentdb');
    app.listen(3000, () => {
      console.log(' Server running on port 3000');
      console.log('');
      console.log(' Test URLs:');
      console.log('   GET:  http://localhost:3000/');
      console.log('   POST: http://localhost:3000/api/students');
      console.log('   GET:  http://localhost:3000/api/students');
      console.log('');
      console.log(' Ready for Postman testing!');
    });
  })
  .catch((error) => {
    console.log(' MongoDB connection failed:', error.message);
  });