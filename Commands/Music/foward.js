const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['f'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('foward')
        .setDescription('Foward current song.')
        .addIntegerOption(option =>
			option
				.setName('amount')
				.setDescription('Amount of seconds to be forwarded.')
				.setRequired(true)
				.setMinValue(1)
        ),

	inVoiceChannel: true,

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        const amount = interaction.options.getInteger('amount');
        const time = Number(amount);

        await queue.seek((queue.currentTime + time));

        await interaction.reply({
			content: `Forward the song for **${time}**s!`,
			ephemeral: false,
		});
	},
};