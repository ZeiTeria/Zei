const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: [],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('volume')
        .setDescription('Set the volume of the music playback.')
        .addIntegerOption(option =>
			option
				.setName('percentage')
				.setDescription('Volume percentage')
				.setRequired(true)
				.setMinValue(1)
                .setMaxValue(200)
        )
        .setDMPermission(false),
    
    example: '/volume 80',

	inVoiceChannel: true,

	usage: ['/volume [volume level]'],

	async execute(interaction) {
        const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        const value = interaction.options.getInteger('percentage');

        await queue.setVolume(value);

        await interaction.reply({
            content: `${interaction.client.emotes.success} | Volume set to \`${value}\`!`,
            ephemeral: false,
        });
	},
};