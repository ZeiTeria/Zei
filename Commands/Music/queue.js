const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['q'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('Show the music queue.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/queue', '/q'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        const q = await queue.songs
            .map((song, i) => `${i === 0 ? 'Playing:' : `${i}.`} ${song.name} - \`${song.formattedDuration}\``)
            .join('\n');
            
        await interaction.reply({
            content: `${interaction.client.emotes.queue} | **Server Queue**\n${q}`,
            ephemeral: false,
        });
	},
};