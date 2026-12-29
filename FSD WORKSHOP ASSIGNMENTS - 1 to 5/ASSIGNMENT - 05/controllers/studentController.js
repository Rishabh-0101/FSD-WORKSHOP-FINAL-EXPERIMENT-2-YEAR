const mongoose = require('mongoose');
const Student = require('../models/Student');

// common error handling
const handle = (fn) => async (req, res) => {
  try {
    if (req.params.id && !mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ error: 'Invalid student ID' });
    await fn(req, res);
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ error: 'Email already exists' });
    if (e.name === 'ValidationError' || e.name === 'CastError') return res.status(400).json({ error: e.message });
    res.status(500).json({ error: e.message });
  }
};
const found = (res, doc, data = doc) => doc ? res.json(data) : res.status(404).json({ error: 'Student not found' });

exports.create = handle(async (req, res) => res.status(201).json(await Student.create(req.body)));

exports.getAll = handle(async (req, res) => {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const min = Number(req.query.minAge);
    if (Number.isNaN(min)) return res.status(400).json({ error: 'minAge must be a number' });
    filter.age = { $gte: min };
  }
  res.json(await Student.find(filter));
});

exports.getOne = handle(async (req, res) => found(res, await Student.findById(req.params.id)));

exports.update = handle(async (req, res) =>
  found(res, await Student.findByIdAndUpdate(req.params.id, { $set: req.body || {} }, { new: true, runValidators: true })));

exports.remove = handle(async (req, res) => {
  const doc = await Student.findByIdAndDelete(req.params.id);
  found(res, doc, { message: 'Student deleted', student: doc });
});
