const { Schema, model } = require('mongoose');

const EpicGamesSchema = new Schema({
	Guild: { type: String },
	Channel: { type: String },
	Time: { type: String },
});

module.exports = model('EpicGames', EpicGamesSchema);