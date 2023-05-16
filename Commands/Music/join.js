const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['j'],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('join')
        .setDescription('Join the voice channel you are currently in.'),

	inVoiceChannel: true,

	usage: ['/join', '/j'],

	async execute(interaction) {
		const voiceChannel = interaction.member.voice.channel;
        const permissions = voiceChannel.permissionsFor(interaction.client.user);

        if (!permissions.has('CONNECT') || !permissions.has('SPEAK')) {
            return await interaction.reply({ 
				content: `${interaction.client.emotes.error} | I do not have permission to join or speak in your voice channel.`, 
				ephemeral: true,
			});
        }

		await interaction.client.distube.voices.join(voiceChannel);

		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`,
			ephemeral: false,
		});
	},
};