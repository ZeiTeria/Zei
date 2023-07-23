const { Schema, model } = require('mongoose');

const dateSchema = new Schema({
	ID: { type: Number },
	EpicGames: { type: String },
});

module.exports = model('Dates', dateSchema);