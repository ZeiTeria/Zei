const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: "Private",
	
	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('role')
		.setDescription('Add 3 Roles To All Members'),

	usage: ['/role'],
		
	async execute(interaction) {
        const guild = interaction.guild;
        const botMember = guild.me;

        const members = guild.members.cache;

        const roleIdsToAdd = ['role_id_1', 'role_id_2'];

        // Loop through each member
        members.forEach(member => {
         // Check if the member is not the bot
        if (!member.user.bot && member.id !== botMember.id) {
            // Add the role(s) to the member
            member.roles.add(roleIdsToAdd)
            .then(() => {
                // Role(s) added successfully
                console.log(`Roles added to ${member.user.tag}`);
            })
            .catch(error => {
                // Error occurred while adding role(s)
                console.error(`Error adding roles to ${member.user.tag}: ${error}`);
          });
        }
    });
        await interaction.reply('Roles added to all members except the bot.');
	},
};