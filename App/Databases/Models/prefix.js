const { Schema, model } = require('mongoose');

const prefixSchema = new Schema({
	Guild: { type: String },
	Prefix: { type: String, default: '!' },
});

module.exports = model('Prefixes', prefixSchema);