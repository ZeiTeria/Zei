// Normal
const { Client, Collection, EmbedBuilder, GatewayIntentBits, Partials, WebhookClient, codeBlock } = require('discord.js');
const logs = require('discord-logs');
require('dotenv').config();

// Music
const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { SoundCloudPlugin } = require('@distube/soundcloud');
const { YtDlpPlugin } = require('@distube/yt-dlp');

// Config
const { color, emoji } = require('../config.json');
const configSchema = require('./Databases/Models/config');

const { deployCommands, deployPrefixCommands } = require('./Handlers/commands');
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
process.openStdin().addListener('data', async res => {
	const text = res.toString().trim();
	if (text !== '') {
		const data = await configSchema.findOne({ ID: 1 });
		const id = data.PromptChannelID;
		const splitInput = text.split(/ +/g);
		client.channels.cache.get(id).send(splitInput.join(' '));
	}
});

// Require
require('./Handlers/process');
require('./Databases/connect');

// Login
client.login(process.env.TOKEN)
	.then(async () => {
		handleLogs(client);
		loadEvents(client);
		loadCommands(client);
		await saveGuilds(client);
		deployCommands();
		deployPrefixCommands(client);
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
			username: `${client.user.username}`,
			embeds: [embed],
		});
	});

module.exports = {
	client,
};