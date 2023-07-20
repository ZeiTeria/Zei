const { Schema, model } = require('mongoose');

const logSchema = new Schema({
	Guild: String,
	Channel: String,
});

module.exports = model('Logs', logSchema);