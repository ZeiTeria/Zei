const { SlashCommandBuilder } = require('discord.js');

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
				await interaction.reply({
					content: `Username: ${user.username}\nID: ${user.id}\nJoined on ${user.member.joinedAt}`,
					ephemeral: false,
				});
			} else {
				await interaction.reply({
					content: `Your username: ${interaction.user.username}\nYour ID: ${interaction.user.id}\nJoined on ${interaction.member.joinedAt}`,
					ephemeral: false,
				});
			}
		} else if (interaction.options.getSubcommand() === 'server') {
			await interaction.reply({
				content: `Server name: ${interaction.guild.name}\nTotal members: ${interaction.guild.memberCount}`,
				ephemeral: false,
			});
		}
	},
};