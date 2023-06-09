const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	aliases: ['ps'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('playskip')
        .setDescription('Play a song immediately, skipping the current song.')
        .addStringOption(option =>
            option
                .setName('song')
                .setDescription('The YouTube URL or search query')
                .setRequired(true)
        )
        .setDMPermission(false),

    example: '/playskip Believer',

	inVoiceChannel: true,

	usage: ['/playskip [song name or URL]', '/ps [song name or URL]'],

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
            interaction,
            skip: true,
        })

        await interaction.reply({ 
            content : `${interaction.client.emotes.success} | Done!`, 
            ephemeral: true,
        });
    },
};