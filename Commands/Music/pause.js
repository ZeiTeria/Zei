const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('pause')
        .setDescription('Pause the currently playing song.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/pause'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }
        
        if (queue.paused) {
            return await interaction.reply({
                content: `${interaction.client.emotes.error} | The current song is already paused.`,
                ephemeral: true,
            })
        }
        
        await queue.pause();

        await interaction.reply({
            content: `${interaction.client.emotes.pause} | Paused!`,
            ephemeral: false,
        });
	},
};