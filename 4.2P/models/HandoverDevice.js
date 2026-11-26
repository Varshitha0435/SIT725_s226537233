// A separate Mongoose model keeps the database fields away from the page code.
const mongoose = require('mongoose');

const checkSchema = new mongoose.Schema({
  instruction: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false }
}, { _id: false });

const deviceSchema = new mongoose.Schema({
  deviceCode: { type: String, required: true, unique: true, trim: true },
  displayName: { type: String, required: true, trim: true },
  deviceType: { type: String, required: true, enum: ['Camera', 'Hub', 'Doorbell', 'Lock'] },
  illustration: { type: String, required: true },
  handoverNote: { type: String, required: true },
  safetyChecks: { type: [checkSchema], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('HandoverDevice', deviceSchema);
