const { Schema, model } = require('mongoose');

const epicGameSchema = new Schema({
	Guild: { type: String },
	Channel: { type: String },
	Time: { type: String },
});

module.exports = model('EpicGames', epicGameSchema);