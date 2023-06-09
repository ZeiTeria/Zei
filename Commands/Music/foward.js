const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('foward')
        .setDescription('Forward the current playing song by a specified duration.')
        .addIntegerOption(option =>
			option
				.setName('duration')
				.setDescription('Amount of seconds to be forwarded.')
				.setRequired(true)
				.setMinValue(1)
        )
		.setDMPermission(false),

	example: '/foward 10',

	inVoiceChannel: true,

	usage: ['/forward [duration]'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        const amount = interaction.options.getInteger('duration');
        const time = Number(amount);

        await queue.seek((queue.currentTime + time));

        await interaction.reply({
			content: `Forward the song for **${time}**s!`,
			ephemeral: false,
		});
	},
};