const { SlashCommandBuilder } = require('discord.js');


module.exports = {
	aliases: [],

	category: 'Music',

    cooldown: 5,
    
	data: new SlashCommandBuilder()
        .setName('shuffle')
        .setDescription('Shuffle the songs in the queue.')
        .setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/shuffle'],

	async execute(interaction) {
        const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        await queue.shuffle();

        await interaction.reply({ 
            content: `Shuffled songs in the queue.`,
            ephemeral: false,
        })
	},
};