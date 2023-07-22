const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema({
	id: { type: String },
	name: { type: String },
	icon: { type: String },
	users: { type: Number },
});

module.exports = mongoose.model('Guilds', guildSchema);