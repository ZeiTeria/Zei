// Normal
const { Client, Collection, EmbedBuilder, GatewayIntentBits, Partials, WebhookClient, codeBlock } = require('discord.js');
const logs = require('discord-logs');
require('../mongo');
require('dotenv').config();

// Music
const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { SoundCloudPlugin } = require('@distube/soundcloud');
const { YtDlpPlugin } = require('@distube/yt-dlp');

// Config
const { color, emoji, promptChannelId } = require('../config.json');

const { deployCommands, deployPrefixCommands } = require('./Handlers/commands');
const { changeConfig } = require('./Handlers/config');
const { checkTime } = require('./Handlers/epic-games');
const { handleLogs } = require('./Handlers/logs');
const { loadEvents, saveGuilds } = require('./Handlers/events');
const { loadCommands } = require('./Handlers/commands');
const { distubeEvents } = require('./Handlers/music');

// Client
const client = new Client({
	intents: [Object.keys(GatewayIntentBits)],
	partials: [Object.keys(Partials)],
	autoReconnect: true,
});
const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});
client.distube = new DisTube(client, {
	emitNewSongOnly: true,
	emitAddSongWhenCreatingQueue: false,
	emitAddListWhenCreatingQueue: false,
	leaveOnStop: false,
	plugins: [
		new SpotifyPlugin({
			emitEventsAfterFetching: true,
		}),
		new SoundCloudPlugin(),
		new YtDlpPlugin(),
	],
	searchSongs: 1,
});
client.commands = new Collection();
client.prefixCommands = new Collection();
client.cooldowns = new Collection();
client.emotes = emoji;
client.color = color;
distubeEvents(client);
logs(client, {
});

// CMD
process.openStdin().addListener('data', res => {
	const text = res.toString().trim();
	if (text !== '') {
		const splitInput = text.split(/ +/g);
		client.channels.cache.get(promptChannelId).send(splitInput.join(' '));
	}
});

// Require
require('./Handlers/process');
require('./Databases/connect');

// Login
client.login(process.env.TOKEN)
	.then(() => {
		handleLogs(client);
		loadEvents(client);
		loadCommands(client);
		saveGuilds(client);
		deployCommands();
		deployPrefixCommands(client);
		changeConfig('promptChannelId', '1108324004604944395');
		checkTime(client);
	})
	.catch(error => {
		console.error('[ERROR]'.red + ' Error occurred while login:', error);

		const embed = new EmbedBuilder()
			.setTitle('🚨・Client Can`t Login')
			.addFields({
				name: 'Error',
				value: codeBlock(error),
			})
			.setColor(color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	});

module.exports = {
	client,
};