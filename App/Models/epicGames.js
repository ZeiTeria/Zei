const { Schema, model } = require('mongoose');

const EpicGamesSchema = new Schema({
	Guild: String,
	Channel: String,
	Time: String,
});

module.exports = model('EpicGames', EpicGamesSchema);