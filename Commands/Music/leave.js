const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('leave')
        .setDescription('Leave the voice channel.')
		.setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/leave'],

	async execute(interaction) {
		
		await interaction.client.distube.voices.leave(interaction);

		await interaction.reply({ 
			content : `${interaction.client.emotes.success} | Done!`,
			ephemeral: false,
		});
	},
};