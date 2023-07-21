const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('invite-info')
		.setDescription('Get info about the invites server.')
		.addStringOption(option =>
			option
				.setName('invite-link')
				.setDescription('The invite link you want to check.')
				.setRequired(true),
		),

	example: '/invite-info https://discord.gg/BZG8Na9gkP',

	usage: ['/invite-info [invite-link]'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const input = interaction.options.getString('invite-link');

			input.replace('discord.gg', '');
			input.replace('https://discord.gg/', '');
			input.replace('http://discord.gg/', '');

			let invites;
			try {
				invites = await interaction.client.fetchInvite(input, { withCounts: true });
			}
			catch (error) {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
				await interaction.deleteReply();
				return await interaction.followUp({
					content: `${interaction.client.emotes.error} | I couldn\`t find an invite matching: \`${input}\`.`,
					ephemeral: true,
				});
			}

			let me = interaction.client.guilds.cache.get(invites.guild.id);

			if (!me) me = false;
			else me = true;

			const embed = new EmbedBuilder()
				.setTitle(`👪・${invites.guild.name}`)
				.setDescription(`*${invites.guild.description ?? 'none'}*`)
				.setColor(interaction.client.color.blue)
				.setThumbnail(invites.guild.iconURL())
				.addFields({ name: '📜 Server Features: ', value: `> *${invites.guild.features.join('\n> ')}*` })
				.addFields({ name: `💵 Boosts: \`${invites.guild.premiumSubscriptionCount}\``, value: ' ' })
				.addFields({ name: `📝 Member Count: \`${invites.memberCount}\``, value: ' ' })
				.addFields({ name: `🔖 Server ID: \`${invites.guild.id}\``, value: ' ' })
				.addFields({ name: `🔒 Vanity Invite Code: \`${invites.guild.vanityURLCode ?? 'None'}\``, value: ' ' })
				.addFields({ name: `💪 Includes Zei: \`${me}\``, value: ' ' })
				.setImage(invites.guild.bannerURL({ size: 2048 }))
				.setTimestamp()
				.setFooter({ text: `🔗 | ${input} Invite Information` });

			await interaction.editReply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};