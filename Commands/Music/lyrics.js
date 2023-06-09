const { SlashCommandBuilder } = require('discord.js');
const lyricsFinder = require('lyrics-finder');

module.exports = {
	aliases: ['lyric'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('lyrics')
        .setDescription('Display the lyrics for the currently playing song.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/lyrics', '/lyric'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }
        
        const currentSong = queue.songs[0];

        try {
            const lyrics = await lyricsFinder(currentSong.name, currentSong.artist);
            
            if (!lyrics) {
                return interaction.reply({
                    content: `Lyrics not found for the song: ${currentSong.name}`,
                    ephemeral: true,
                });
            }

            interaction.reply({
                content: `Lyrics for ${currentSong.name}:\n\n${lyrics}`,
                ephemeral: false,
            });
        } catch (error) {
            console.error('Error fetching lyrics:', error);
            interaction.reply({
                content: `An error occurred while fetching lyrics.`,
                ephemeral: true,
            });
        }
	},
};