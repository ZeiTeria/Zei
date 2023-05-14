const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: [],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('volume')
        .setDescription('Set the current volume.')
        .addIntegerOption(option =>
			option
				.setName('value')
				.setDescription('Volume value')
				.setRequired(true)
				.setMinValue(1)
                .setMaxValue(200)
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

        const value = interaction.options.getInteger('value');

        await queue.setVolume(value);

        await interaction.reply({
            content: `${interaction.client.emotes.success} | Volume set to \`${value}\`!`,
            ephemeral: false,
        });
	},
};