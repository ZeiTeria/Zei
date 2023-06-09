const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('repeat')
        .setDescription('Set repeat mode to Song, Queue, or Off.')
        .addSubcommand(subcommand => 
            subcommand
                .setName('off')
                .setDescription('Turn off')
        )
        .addSubcommand(subcommand => 
            subcommand
                .setName('song')
                .setDescription('Repeat current song')
        )
        .addSubcommand(subcommand => 
            subcommand
                .setName('queue')
                .setDescription('Repeat current queue')
        )
        .setDMPermission(false),

	example: '/repeat queue',

	inVoiceChannel: true,

	usage: ['/repeat [mode]'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({
                content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
                ephemeral: true,
            });
        }

        let mode = null;
        const subCommand = interaction.options.getSubcommand();

        if(subCommand === 'off'){
            mode = 0;
        } else if (subCommand === 'song') {
            mode = 1;
        } else if (subCommand === 'queue') {
            mode = 2;
        }

        mode = queue.setRepeatMode(mode);

        mode = mode ? (mode === 2 ? 'Repeat queue' : 'Repeat song') : 'Off';

        await interaction.reply({
            content: `${interaction.client.emotes.repeat} | Set repeat mode to \`${mode}\``,
            ephemeral: false,
        });
	},
};