const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('seek')
        .setDescription('Skip the song to a specific position.')
        .addStringOption(option =>
			option
				.setName('position')
				.setDescription('Position in minutes and seconds to seek. (Format : mm:ss)')
				.setRequired(true)
        )
		.setDMPermission(false),

	example: '/seek 2:30',

	inVoiceChannel: true,

	usage: ['/seek [position]'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

		const position = interaction.options.getString('position');
        const [minutes, seconds] = position.split(':');
        const time = Number(minutes) * 60 + Number(seconds);
        
        await queue.seek(time);

        await interaction.reply({
			content: `Seeked to **${minutes}:${seconds}**!`,
			ephemeral: false,
		});
	},
};