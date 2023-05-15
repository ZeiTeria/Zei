const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { writePlaylist } = require('../../Utils/playList');

module.exports = {
	aliases: ['pl'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('playlist')
        .setDescription('Add song to your playlist.')
        .addStringOption(option =>
            option
                .setName('song')
                .setDescription('The YouTube URL or search query')
                .setRequired(true)
        ),

	async execute(interaction) {
        const id = interaction.user.id;
        const song = interaction.options.getString('song');

        writePlaylist(id, song)

        await interaction.reply({ 
            content : `${interaction.client.emotes.success} | Done!`, 
            ephemeral: true,
        });
    },
};