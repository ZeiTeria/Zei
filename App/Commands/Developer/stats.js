const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	data: new SlashCommandBuilder()
		.setName('stats')
		.setDescription('Server Count.'),

	usage: ['/stats'],

	isDeveloper: true,

	isShard: true,

	async execute(interaction) {
		const promises = [
			interaction.client.shard.fetchClientValues('guilds.cache.size'),
			interaction.client.shard.broadcastEval(c => c.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)),
		];

		return Promise.all(promises)
			.then(results => {
				const totalGuilds = results[0].reduce((acc, guildCount) => acc + guildCount, 0);
				const totalMembers = results[1].reduce((acc, memberCount) => acc + memberCount, 0);
				return interaction.reply({
					content: `Server count: ${totalGuilds}\nMember count: ${totalMembers}`,
					ephemeral: true,
				});
			})
			.catch(error => {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
			});
	},
};