import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  program: {
    type: String,
    required: true
  },
  gpa: {
    type: Number,
    required: true
  }
});

const Student = mongoose.model('Student', studentSchema);

export default Student;