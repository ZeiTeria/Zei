const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	discordId: { type: String },
	username: { type: String },
	guilds: { type: Array },
	date: { type: Date },
	avatarURL: { type: String },
});

module.exports = mongoose.model('User', userSchema);