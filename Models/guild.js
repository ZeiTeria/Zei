const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema({
	id: { type: String, required: true },
	name: { type: String, required: true },
	icon: { type: String, required: true },
});

module.exports = mongoose.model('Guild', guildSchema);