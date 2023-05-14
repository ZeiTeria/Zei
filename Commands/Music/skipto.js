const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: ['st'],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('skipto')
        .setDescription('Skip the current song to.')
        .addIntegerOption(option =>
			option
				.setName('position')
				.setDescription('Position of the song in the queue')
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
        const num = Number(position);
        
        await interaction.client.distube.jump(interaction, num).then(song => {
            interaction.channel.send({
                content: `Skipped to: ${song.name}`,
                ephemeral: false,
            })
        })
	},
};