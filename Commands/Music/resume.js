const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('resume')
        .setDescription('Resume playback of the currently paused song.')
        .setDMPermission(false),
        
	inVoiceChannel: true,

	usage: ['/resume'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }
        
        if (queue.paused) {
            await queue.resume();
            await interaction.reply({
                content: `${interaction.client.emotes.pause} | Resumed!`,
                ephemeral: false,
            });
        } else {
            await interaction.reply({
                content: `${interaction.client.emotes.error} | The current song is not paused.`,
                ephemeral: true,
            })
        }        
	},
};