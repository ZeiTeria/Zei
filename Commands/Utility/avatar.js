const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('avatar')
		.setDescription('Get the avatar URL of the selected user, or your own avatar.')
		.addUserOption(option => 
			option
				.setName('target').setDescription('The user\'s avatar to show')
		),

	example: '/avatar @World',

	usage: ['/avatar (user)'],
	
	async execute(interaction) {
		const user = interaction.options.getUser('target');

		if (user) return interaction.reply({
			content: `${user.username}'s avatar: ${user.displayAvatarURL({ dynamic: true })}`,
			ephemeral: false,
		});
		
		return interaction.reply({
			content: `Your avatar: ${interaction.user.displayAvatarURL()}`,
			ephemeral: false,
		});
	},
};