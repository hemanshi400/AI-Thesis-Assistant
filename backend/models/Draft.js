const mongoose = require('mongoose');

const draftSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  abstract: { type: String, required: true },
  keywords: { type: String },
  conclusion: { type: String },
  formatType: { type: String, default: 'IEEE' },
  sections: { type: Object, default: {} },
  disclaimer: { type: String },
  warnings: { type: [String], default: [] },
  version: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Draft', draftSchema);
