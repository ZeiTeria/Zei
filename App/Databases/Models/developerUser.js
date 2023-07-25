const mongoose = require('mongoose');

const developerUserSchema = new mongoose.Schema({
	ID: { type: String },
	Badge: { type: String, default: 'Developer' },
});

module.exports = mongoose.model('DeveloperUsers', developerUserSchema);