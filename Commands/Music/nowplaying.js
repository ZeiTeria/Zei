const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['np'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('nowplaying')
        .setDescription('Show information about the currently playing song.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/nowplaying', '/np'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }
        
        const song = await queue.songs[0];

        await interaction.reply({
            content: `${interaction.client.emotes.play} | I'm playing **\`${song.name}\`**, by ${song.user}`,
            ephemeral: false,
        });
	},
};