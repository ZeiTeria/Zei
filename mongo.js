const mongoose = require('mongoose');
const { EmbedBuilder, WebhookClient, codeBlock } = require('discord.js');
require('dotenv').config();
require('colors');

const { color } = require('./config.json');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

const processType = process.env.PROCESS;

const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

const option = {
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	keepAlive: true,
	family: 4,
};

mongoose.connect(url, option)
	.then(() => {
		console.log('[ON]'.green + ` MongoDB for ${processType} connected.`);

		const embed = new EmbedBuilder()
			.setTitle('✅・MongoDB Connected')
			.addFields([
				{
					name: 'Success',
					value: codeBlock(` MongoDB for ${processType} connected.`),
				},
			])
			.setColor(color.green);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	})
	.catch((error) => {
		console.error('[ERROR]'.red + ` MongoDB for ${processType} failed to connect: `, error);

		const embed = new EmbedBuilder()
			.setTitle('❎・MongoDB Connected')
			.addFields([
				{
					name: 'Failed',
					value: codeBlock(` MongoDB for ${processType} failed to connect`),
				},
				{
					name: 'Error',
					value: codeBlock(error),
				},
			])
			.setColor(color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	});

mongoose.connection.on('disconnected', () => {
	console.log('[DC]'.red + ' MongoDB');

	mongoose.connect(url, option)
		.then(() => {
			console.log('[SUCCESS]'.green + ` MongoDB for ${processType} reconnected`);

			const embed = new EmbedBuilder()
				.setTitle('✅・MongoDB Reconnected')
				.addFields([
					{
						name: 'Success',
						value: codeBlock(` MongoDB for ${processType} reconnected.`),
					},
				])
				.setColor(color.red);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		})
		.catch((error) => {
			console.error('[ERROR]'.red + ` MongoDB for ${processType} failed to reconnect: `, error);

			const embed = new EmbedBuilder()
				.setTitle('❎・MongoDB Reconnected')
				.addFields([
					{
						name: 'Failed',
						value: codeBlock(` MongoDB for ${processType} reconnected.`),
					},
					{
						name: 'Error',
						value: codeBlock(error),
					},
				])
				.setColor(color.red);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		});
});