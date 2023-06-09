const { SlashCommandBuilder, EmbedBuilder, User } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
        .setName('info')
	    .setDescription('Get info about a user or a server.')
	    .addSubcommand(subcommand =>
		    subcommand
			    .setName('user')
    			.setDescription('Info about a user')
    			.addUserOption(option => 
					option
						.setName('target').setDescription('The user')
				)
		)
    	.addSubcommand(subcommand =>
	    	subcommand
	    		.setName('server')
	    		.setDescription('Info about the server')
		)
		.setDMPermission(false),
	
	example: '/info user @World',

	usage: ['/info user (user)', '/info server'],
				
	async execute(interaction) {
		if (interaction.options.getSubcommand() === 'user') {
			const user = interaction.options.getUser('target');

			if (user) {
				console.log(user);
				const embed = new EmbedBuilder()
					.setTitle(`${user.username} Information`)
					.setColor(interaction.client.color.white)
					.setThumbnail(user.displayAvatarURL())
					.addFields({ name: 'Tag', value: user.tag, inline: true})
					.addFields({ name: 'Id', value: user.id, inline: true})
					.setFooter({ text: `Created at: ${user.createdAt}`});
				await interaction.reply({
					embeds: [embed],
					ephemeral: false,
				});
			} else {
				const embed = new EmbedBuilder()
					.setTitle(`${interaction.user.username} Information`)
					.setColor(interaction.client.color.white)
					.setThumbnail(interaction.user.displayAvatarURL())
					.addFields({ name: 'Tag', value: interaction.user.tag, inline: true})
					.addFields({ name: 'Id', value: interaction.user.id, inline: true})
					.setFooter({ text: `Created at: ${interaction.user.createdAt}`});
				await interaction.reply({
					embeds: [embed],
					ephemeral: false,
				});
			}
		} else if (interaction.options.getSubcommand() === 'server') {
			const embed = new EmbedBuilder()
					.setTitle(`${interaction.guild.name} Information`)
					.setDescription(`${interaction.guild.description}`)
					.setColor(interaction.client.color.white)
					.setThumbnail(interaction.guild.iconURL())
					.addFields({ name: 'Owner', value: `<@${interaction.guild.ownerId}>`, inline: true})
					.addFields({ name: 'Guild Id', value: `${interaction.guild.id}`, inline: true})
					.addFields({ name: '\u200B', value: '\u200B' })
					.addFields({ name: 'Total Members', value: `${interaction.guild.memberCount}`, inline: true})
					.addFields({ name: 'Total Roles', value: `${interaction.guild.roles.cache.size}`, inline: true})
					.addFields({ name: 'Total Channels', value: `${interaction.guild.channels.cache.size}`, inline: true})
					.setFooter({ text: `Created at: ${interaction.guild.createdAt}`});
			await interaction.reply({
				embeds: [embed],
				ephemeral: false,
			});
		}
	},
};