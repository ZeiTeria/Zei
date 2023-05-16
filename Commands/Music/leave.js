const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['l'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('leave')
        .setDescription('Leave the voice channel.'),

	inVoiceChannel: true,

	usage: ['/leave', 'l'],

	async execute(interaction) {
		
		await interaction.client.distube.voices.leave(interaction);

		await interaction.reply({ 
			content : `${interaction.client.emotes.success} | Done!`,
			ephemeral: false,
		});
	},
};