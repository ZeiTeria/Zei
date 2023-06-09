const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: [],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('stop')
        .setDescription('Stop the music queue and clear it.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/stop'],

	async execute(interaction) {
        const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        await queue.stop();

        await interaction.reply({
            content: `${interaction.client.emotes.success} | Stopped!`,
            ephemeral: false,
        });
	},
};