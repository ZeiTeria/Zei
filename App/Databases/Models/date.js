const { Schema, model } = require('mongoose');

const dateSchema = new Schema({
	EpicGames: { Type: Date, default : null },
});

module.exports = model('Dates', dateSchema);