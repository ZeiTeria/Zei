//Normal
const { Client, Collection, GatewayIntentBits } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const { status } = require('./utils');
require('dotenv').config();

//Music
const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { SoundCloudPlugin } = require('@distube/soundcloud');
const { YtDlpPlugin } = require('@distube/yt-dlp');

//Config
const { color, clientId, channelId, emoji, port } = require('./config.json');

//Client
const client = new Client({ 
	intents: [ 
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.GuildVoiceStates, 
        GatewayIntentBits.MessageContent 
    ],
});
client.distube = new DisTube(client, {
	emitNewSongOnly: true,
	emitAddSongWhenCreatingQueue: false,
    emitAddListWhenCreatingQueue: false,
	leaveOnStop: false,
	plugins: [
		new SpotifyPlugin({
		  	emitEventsAfterFetching: true
		}),
		new SoundCloudPlugin(),
		new YtDlpPlugin()
	],
    searchSongs: 1,
});
client.commands = new Collection();
client.cooldowns = new Collection();
client.emotes = emoji;
client.color = color;
const app = express();

//Events
const eventsPath = path.join(__dirname, 'Events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
	const filePath = path.join(eventsPath, file);
	const event = require(filePath);

	if (event.once) {
		client.once(event.name, (...args) => event.execute(...args));
	} else {
		client.on(event.name, (...args) => event.execute(...args));
	};
};

	//CMD
	process.openStdin().addListener("data", res => {
    	let text = res.toString().trim();
    	if (text !== "") {
    	    let splitInput = text.split(/ +/g);
    	    client.channels.cache.get(channelId).send(splitInput.join(" "));
    	}
	});

//Commands
const foldersPath = path.join(__dirname, 'Commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);

		if ('data' in command && 'execute' in command) {
			client.commands.set(command.data.name, command);
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		};
	};
};

	//Music
	client.distube
		.on('playSong', (queue, song) => {
    		queue.textChannel.send(
      			`${client.emotes.play} | Playing \`${song.name}\` - \`${song.formattedDuration}\`\nRequested by: ${song.user}\n${status(queue)}`
    		)
  		})
  		.on('addSong', (queue, song) => {
    		queue.textChannel.send(
      			`${client.emotes.success} | Added ${song.name} - \`${song.formattedDuration}\` to the queue by ${song.user}\n${status(queue)}`
    		)
  		})
  		.on('addList', (queue, playlist) => {
   			 queue.textChannel.send(
      			`${client.emotes.success} | Added \`${playlist.name}\` playlist (${playlist.songs.length} songs) to queue\n${status(queue)}`
    		)
  		})
  		.on('error', (channel, e) => {
    		console.log(`error\nChannel: ${channel}\nError: ${e}`);
    		if (channel) channel.send(`${client.emotes.error} | An error encountered: ${e.toString().slice(0, 1974)}`)
    		else console.error(e)
  		})
  		.on('empty', queue => {
    		const voiceChannel = queue.voiceChannel;
    		console.log(`empty\nChannel: ${voiceChannel.name}`);
    		if (voiceChannel && voiceChannel.guild.me.voice.channel === voiceChannel) {
      			voiceChannel.send('Voice channel is empty! Leaving the channel...');
    		} else {
      			console.error('Voice channel not found or bot is not in the channel!');
    		}
  		})
  		.on('searchNoResult', (interaction, query) => {
    		console.log(`searchNoResult\nQuery: ${query}`);
    		interaction.reply({
      			content: `${client.emotes.error} | No result found for \`${query}\`!`,
      			ephemeral: true,
    		})
  		})
  		.on('finish', queue => {
   			queue.textChannel.send('Finished!')
  		})
  		// DisTubeOptions.searchSongs = true
  		.on("searchResult", (interaction, result) => {
    		let i = 0
    		message.channel.send(
        		`**Choose an option from below**\n${result.map(song => `**${++i}**. ${song.name} - \`${song.formattedDuration}\``).join("\n")}\n*Enter anything else or wait 60 seconds to cancel*`
    		)
  		})
  		.on("searchCancel", interaction => {
    		interaction.reply({
     			content: `${client.emotes.error} | Searching canceled`,
      			ephemeral: true,
    		})
  		})
  		.on("searchInvalidAnswer", interaction => {
    		interaction.reply({
      			content: `${client.emotes.error} | Invalid answer! You have to enter the number in the range of the results`,
      			ephemeral: true,
    		})
  		})
  		.on("searchDone", (message, result) => {
    		const interaction = {
      			client: message.client,
      			member: message.member,
      			options: {
          			getString: () => result.url
      			},
      			reply: async (content) => {
          			console.log(content);
      			}
    		};
		client.commands.get('play').execute(interaction);
  		});

//Oath



//Login
client.login(process.env.TOKEN).catch(error => {
    console.error('Error occurred while logging in:', error);
});