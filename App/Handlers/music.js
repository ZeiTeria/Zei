function status(queue) {
	return `Volume: \`${queue.volume}%\` | Filter: \`${queue.filters.names.join(', ') || 'Off'}\` | Loop: \`${queue.repeatMode ? (queue.repeatMode === 2 ? 'All Queue' : 'This Song') : 'Off'}\` | Autoplay: \`${queue.autoplay ? 'On' : 'Off'}\``;
}

function distubeEvents(client) {
	client.distube
		.on('playSong', (queue, song) => {
			queue.textChannel.send(
				`${client.emotes.play} | Playing \`${song.name}\` - \`${song.formattedDuration}\`\nRequested by: ${song.user}\n${status(queue)}`,
			);
		})
		.on('addSong', (queue, song) => {
			queue.textChannel.send(
				`${client.emotes.success} | Added ${song.name} - \`${song.formattedDuration}\` to the queue by ${song.user}\n${status(queue)}`,
			);
		})
		.on('addList', (queue, playlist) => {
			queue.textChannel.send(
				`${client.emotes.success} | Added \`${playlist.name}\` playlist (${playlist.songs.length} songs) to queue\n${status(queue)}`,
			);
		})
		.on('error', (channel, e) => {
			console.log('[ERROR]'.red + `\nChannel: ${channel}\nError: ${e}`);
			if (channel) channel.send(`${client.emotes.error} | An error encountered: ${e.toString().slice(0, 1974)}`);
			else console.error(e);
		})
		.on('empty', queue => {
			const voiceChannel = queue.voiceChannel;
			console.log('[EMPTY]'.red + `\nChannel: ${voiceChannel.name}`);
			if (voiceChannel && voiceChannel.guild.me.voice.channel === voiceChannel) {
				voiceChannel.send('Voice channel is empty! Leaving the channel...');
			}
			else {
				console.error('Voice channel not found or bot is not in the channel!');
			}
		})
		.on('searchNoResult', (interaction, query) => {
			console.log('[SEARCH NO RESULT]'.red + `\nQuery: ${query}`);
			interaction.reply({
				content: `${client.emotes.error} | No result found for \`${query}\`!`,
				ephemeral: true,
			});
		})
		.on('finish', queue => {
			queue.textChannel.send('Finished!');
		})
		// DisTubeOptions.searchSongs = true
		.on('searchResult', (interaction, result) => {
			let i = 0;
			interaction.reply({
				content: `**Choose an option from below**\n${result.map(song => `**${++i}**. ${song.name} - \`${song.formattedDuration}\``).join('\n')}\n*Enter anything else or wait 60 seconds to cancel*`,
				ephemeral: true,
			});
		})
		.on('searchCancel', interaction => {
			interaction.reply({
				content: `${client.emotes.error} | Searching canceled`,
				ephemeral: true,
			});
		})
		.on('searchInvalidAnswer', interaction => {
			interaction.reply({
				content: `${client.emotes.error} | Invalid answer! You have to enter the number in the range of the results`,
				ephemeral: true,
			});
		})
		.on('searchDone', (message, result) => {
			const interaction = {
				client: message.client,
				member: message.member,
				options: {
					getString: () => result.url,
				},
				reply: async (content) => {
					console.log(content);
				},
			};
			client.commands.get('play').execute(interaction);
		});
}

module.exports = {
	distubeEvents,
	status,
};