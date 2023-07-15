const { ApplicationCommandType, ContextMenuCommandBuilder, EmbedBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Apps',

	cooldown: 0,

	data: new ContextMenuCommandBuilder()
		.setName('User Information')
		.setType(ApplicationCommandType.User)
		.setDMPermission(false),

	async execute(interaction) {
		const user = interaction.targetMember;

		const date = new Date(user.joinedTimestamp);

		const embed = new EmbedBuilder()
			.setTitle(`${user.user.username} Information`)
			.setColor(interaction.client.color.blue)
			.setThumbnail(user.displayAvatarURL())
			.addFields({ name: 'Id', value: `${user.id}`, inline: true })
			.addFields({ name: 'Joined at', value: `${date}`, inline: true })
			.setFooter({ text: `Created at: ${user.user.createdAt}` });
		await interaction.reply({
			embeds: [embed],
			ephemeral: false,
		});
	},
};