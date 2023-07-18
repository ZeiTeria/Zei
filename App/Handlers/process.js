const { EmbedBuilder, WebhookClient, codeBlock } = require('discord.js');
const { color } = require('../../config.json');
require('dotenv').config();

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

process.on('unhandledRejection', error => {
	console.log('[WARNING]'.red, 'Unhandled Rejection:', error);
	if (error) if (error.length > 950) error = error.slice(0, 950) + '... view console for details';
	if (error.stack) if (error.stack.length > 950) error.stack = error.stack.slice(0, 950) + '... view console for details';
	if (!error.stack) return;
	const embed = new EmbedBuilder()
		.setTitle('🚨・Unhandled promise rejection')
		.addFields([
			{
				name: 'Error',
				value: error ? codeBlock(error) : 'No error',
			},
			{
				name: 'Stack error',
				value: error.stack ? codeBlock(error.stack) : 'No stack error',
			},
		])
		.setColor(color.red);
	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('warning', warn => {
	const embed = new EmbedBuilder()
		.setTitle('🚨・New warning found')
		.addFields([
			{
				name: 'Warn',
				value: `\`\`\`${warn}\`\`\``,
			},
		])
		.setColor(color.red);
	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('uncaughtException', (error) => {
	console.log('[WARNING]'.red + 'Uncaught Exception:', error);
});

process.on('uncaughtExceptionMonitor', (error, origin) => {
	console.log('[WARNING]'.red + 'Uncaught Exception Monitor:', error, origin);
});