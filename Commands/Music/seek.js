const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('seek')
        .setDescription('skip the song to position.')
        .addIntegerOption(option =>
			option
				.setName('position')
				.setDescription('Position in seconds to seek.')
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

        const position = interaction.options.getInteger('position');
        const time = Number(position);
        
        await queue.seek(time);

        await interaction.reply({
			content: `Seeked to **${time}**!`,
			ephemeral: false,
		});
	},
};