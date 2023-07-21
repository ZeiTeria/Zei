const { Schema, model } = require('mongoose');

const logSchema = new Schema({
	Guild: { type: String },
	Channel: { type: String },
});

module.exports = model('Logs', logSchema);