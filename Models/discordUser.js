const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	discordId: { type: String, required: true },
	username: { type: String, requied: true },
	guilds: { type: Array, required: true },
	avatar: { type: String, required: true },
	date: { type: Date, required: true },
});

module.exports = mongoose.model('User', userSchema);