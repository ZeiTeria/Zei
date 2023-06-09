const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: ['s'],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('skip')
        .setDescription('Skip the current song.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/skip', '/s'],

	async execute(interaction) {
        const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }
        
        try {
            const song = await queue.skip();
            await interaction.reply({
                content: `${interaction.client.emotes.success} | Skipped! Now playing:\n${song.name}`,
                ephemeral: false,
            });
        } catch (e) {
            await interaction.reply({
                content: `${interaction.client.emotes.error} | ${e}`,
                ephemeral: true,
            });
        }
	},
};