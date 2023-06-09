const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('add')
        .setDescription('Add a song to the queue.')
        .addStringOption(option =>
            option
                .setName('song')
                .setDescription('The YouTube URL or search query')
                .setRequired(true)
        )
        .setDMPermission(false),

    example: '/add Alone',

	inVoiceChannel: true,

	usage: ['/add [song name or URL]'],

	async execute(interaction) {
		const voiceChannel = interaction.member.voice.channel;
        const permissions = voiceChannel.permissionsFor(interaction.client.user);

        if (!permissions.has('CONNECT') || !permissions.has('SPEAK')) {
            return await interaction.reply({ 
                content: `${interaction.client.emotes.error} | I do not have permission to join or speak in your voice channel.`, 
                ephemeral: true,
            });
        }

        const song = interaction.options.getString('song');

        interaction.client.distube.play(voiceChannel, song, {
            member: interaction.member,
            textChannel: interaction.channel,
            interaction
        });

        await interaction.reply({ 
            content : `${interaction.client.emotes.success} | Done!`, 
            ephemeral: true,
        });
    },
};