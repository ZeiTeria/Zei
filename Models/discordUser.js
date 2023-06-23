const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	discordId: { type: String, required: true },
	username: { type: String, requied: true },
	guilds: { type: Array, required: true },
	date: { type: Date, required: true },
	avatarURL: { type: String, requied: true },
});

module.exports = mongoose.model('User', userSchema);