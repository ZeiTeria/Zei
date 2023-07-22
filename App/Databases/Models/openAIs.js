const { Schema, model } = require('mongoose');

const openAISchema = new Schema({
	Guild: { type: String },
	Channel: { type: String },
});

module.exports = model('OpenAIs', openAISchema);