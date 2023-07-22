const { EmbedBuilder, WebhookClient, codeBlock } = require('discord.js');
const { color } = require('../../config.json');
require('dotenv').config();
require('colors');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

process.on('unhandledRejection', error => {
	console.log('[WARN]'.yellow, ' Unhandled Rejection:', error);

	if (error) if (error.length > 950) error = error.slice(0, 950) + '... view console for details';

	if (error.stack) if (error.stack.length > 950) error.stack = error.stack.slice(0, 950) + '... view console for details';

	if (!error.stack) return;

	const embed = new EmbedBuilder()
		.setTitle('🚨・Unhandled Promise Rejection')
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
		.setColor(color.yellow);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('warning', warn => {
	if (warn.code === 'MONGODB DRIVER') {
		return console.error('[WARN]'.yellow, warn.message);
	}

	console.error('[WARN]'.yellow, warn);

	const embed = new EmbedBuilder()
		.setTitle('🚨・New Warning Found')
		.addFields([
			{
				name: 'Warn',
				value: codeBlock(warn),
			},
		])
		.setColor(color.yellow);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('uncaughtException', (error) => {
	console.log('[WARN]'.yellow + ' Uncaught Exception:', error);

	if (error) if (error.length > 950) error = error.slice(0, 950) + '... view console for details';

	if (error.stack) if (error.stack.length > 950) error.stack = error.stack.slice(0, 950) + '... view console for details';

	if (!error.stack) return;

	const embed = new EmbedBuilder()
		.setTitle('🚨・Unhandled Promise Exception')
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
		.setColor(color.yellow);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('uncaughtExceptionMonitor', (error, origin) => {
	console.log('[WARN]'.yellow + ' Uncaught Exception Monitor:', error, origin);

	if (error) if (error.length > 950) error = error.slice(0, 950) + '... view console for details';

	if (error.stack) if (error.stack.length > 950) error.stack = error.stack.slice(0, 950) + '... view console for details';

	if (!error.stack) return;

	const embed = new EmbedBuilder()
		.setTitle('🚨・Unhandled Promise Exception Monitor')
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
		.setColor(color.yellow);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('exit', (code) => {
	console.error('[EXIT]'.magenta, code);

	const embed = new EmbedBuilder()
		.setTitle('🚨・Process Closed')
		.addFields([
			{
				name: 'Exit',
				value: codeBlock(code),
			},
		])
		.setColor(color.red);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
});

process.on('SIGINT', () => {
	console.error('[EXIT]'.magenta ` Process Closed`);

	const embed = new EmbedBuilder()
		.setTitle('🚨・Process Closed')
		.addFields([
			{
				name: 'Exit',
				value: codeBlock('Process Closed With Code: 0'),
			},
		])
		.setColor(color.red);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});

	process.exit(0);
});