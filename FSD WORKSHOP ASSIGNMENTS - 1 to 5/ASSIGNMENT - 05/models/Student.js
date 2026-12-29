const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  age: { type: Number, required: true, min: 18 },
  enrollmentDate: { type: Date, default: Date.now },
  course: { type: String, required: true },
}, { versionKey: false });

module.exports = mongoose.model('Student', studentSchema, 'students');
