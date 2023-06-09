const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('previous')
        .setDescription('Play the previous song in the queue.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/previous'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        const song = await queue.previous();

        await interaction.reply({
            content: `${interaction.client.emotes.success} | Now playing:\n${song.name}`,
            ephemeral: false,
        });
	},
};