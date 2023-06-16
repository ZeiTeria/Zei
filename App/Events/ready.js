const { ActivityType, Events } = require('discord.js');
const mongoose = require('mongoose');
const { botLog } = require('../../config.json');
const { version } = require('../../package.json');
require('colors');

module.exports = {
	name: Events.ClientReady,

	once: true,

	async execute(client) {
		// Connect Monggose
		await mongoose.connect(`mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority` || '', {
			keepAlive: true,
			dbName: 'database',
			useNewUrlParser: true,
			useUnifiedTopology: true,
			family: 4,
		})
			.then(() => {
				console.log('[SUCCESS]'.green + ' MongoDB connected.');
			})
			.catch((error) => {
				console.error('[ERROR]'.red + ' MongoDB failed to connect:', error);
			});

		mongoose.connection.on('disconnected', () => {
			console.log('[DC]'.red + ' MongoDB');

			mongoose.connect(`mongodb+srv://${process.env.USERNAME}:${process.env.MONGO}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority` || '', {
				keepAlive: true,
				dbName: 'database',
				useNewUrlParser: true,
				useUnifiedTopology: true,
				family: 4,
			})
				.then(() => {
					console.log('[SUCCESS]'.green + ' MongoDB reconnected');
				})
				.catch((error) => {
					console.error('[ERROR]'.red + ' MongoDB failded to reconnect:', error);
				});
		});


		const activities = [
			`${client.guilds.cache.size} servers!`,
			`ZTeria Developing ${client.user.username}`,
		];
		let i = 0;

		setInterval(() => client.user.setPresence({
			activities: [{
				name: activities[i++ % activities.length],
				type: ActivityType.Watching,
			}],
		}), 15000);

		console.log('[ONLINE]'.green + ` ${client.user.tag} is online in ${client.guilds.cache.size} servers! `);

		// Send Ready To BotLog
		client.channels.cache.get(botLog).send(`${client.user.username} **${version}** is online`);
	},
};