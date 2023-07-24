const { Schema, model } = require('mongoose');

const configSchema = new Schema({
	ID: { type: Number },
	EpicGamesDate: { type: String },
	PromptChannelID: { type: String, default: '1108324004604944395' },
});

module.exports = model('Configs', configSchema);