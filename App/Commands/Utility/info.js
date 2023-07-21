const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const cpuStat = require('cpu-stat');

const { formatBytes } = require('../../Handlers/commands');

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
						.setName('target')
						.setDescription('The user')
						.setRequired(false),
				),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('server')
				.setDescription('Info about the server'),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('bot')
				.setDescription('Info about me'),
		)
		.setDMPermission(false),

	example: '/info user @World',

	usage: ['/info user (user)', '/info server', '/info bot'],

	async execute(interaction) {
		if (interaction.options.getSubcommand() === 'user') {
			const user = interaction.options.getUser('target') || interaction.user;
			const embed = new EmbedBuilder()
				.setTitle(`👤・${user.username} Information`)
				.setColor(interaction.client.color.blue)
				.setThumbnail(user.displayAvatarURL())
				.addFields({ name: 'Tag', value: user.tag, inline: true })
				.addFields({ name: 'Id', value: user.id, inline: true })
				.setFooter({ text: `Created at: ${user.createdAt}` });
			await interaction.reply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		else if (interaction.options.getSubcommand() === 'server') {
			let verification = interaction.guild.verificationLevel;

			if (verification === 0) verification = 'None';
			if (verification === 1) verification = 'Low';
			if (verification === 2) verification = 'Medium';
			if (verification === 3) verification = 'High';
			if (verification === 4) verification = 'Very High';

			const embed = new EmbedBuilder()
				.setTitle(`👪・${interaction.guild.name} Information`)
				.setDescription(`${interaction.guild.description}`)
				.setColor(interaction.client.color.blue)
				.setThumbnail(interaction.guild.iconURL())
				.addFields({ name: 'Owner', value: `<@${interaction.guild.ownerId}>`, inline: true })
				.addFields({ name: 'Guild Id', value: `${interaction.guild.id}`, inline: true })
				.addFields({ name: '\u200B', value: '\u200B' })
				.addFields({ name: 'Total Members', value: `\`${interaction.guild.memberCount}\``, inline: true })
				.addFields({ name: 'Total Roles', value: `\`${interaction.guild.roles.cache.size}\``, inline: true })
				.addFields({ name: 'Total Channels', value: `\`${interaction.guild.channels.cache.size}\``, inline: true })
				.addFields({ name: 'Total Emojis', value: `\`${interaction.guild.emojis.cache.size}\``, inline: true })
				.addFields({ name: 'Server Boosts', value: `\`${interaction.guild.premiumSubscriptionCount}\``, inline: true })
				.addFields({ name: 'Verification Level', value: `\`${verification}\``, inline: true })
				.setFooter({ text: `Created at: ${interaction.guild.createdAt}` });
			await interaction.reply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		else if (interaction.options.getSubcommand() === 'bot') {
			import('pretty-ms')
				.then((module) => {
					const prettyMilliseconds = module.default;

					cpuStat.usagePercent((error, percent) => {
						if (error) {
							return interaction.reply({
								content: `${interaction.client.emotes.error} | There is an error when running this command.`,
								ephemeral: true,
							});
						}

						const memoryUsage = formatBytes(process.memoryUsage().heapUsed);
						const node = process.version;
						const cpu = percent.toFixed(2);
						let formattedUptime = 'Unknown';
						if (Number.isFinite(interaction.client.uptime)) {
							formattedUptime = prettyMilliseconds(interaction.client.uptime);
						}

						const embed = new EmbedBuilder()
							.setTitle('🤖・__My Information__')
							.setColor(interaction.client.color.white)
							.setTimestamp()
							.addFields(
								{ name: 'Developer:', value: 'ZTeria', inline: true },
								{ name: 'Username:', value: `${interaction.client.user.username}`, inline: true },
								{ name: 'ID:', value: `${interaction.client.user.id}`, inline: true },
								{ name: 'Help Command:', value: '/help', inline: true },
								{ name: 'Uptime:', value: `${formattedUptime}`, inline: true },
								{ name: 'Ping:', value: `${interaction.client.ws.ping}`, inline: true },
								{ name: 'Node Version:', value: `${node}`, inline: true },
								{ name: 'CPU Usage:', value: `${cpu}`, inline: true },
								{ name: 'Memory Usage:', value: `${memoryUsage}`, inline: true },
							);

						return interaction.reply({
							embeds: [embed],
							ephemeral: false,
						});

					});
				})
				.catch((error) => {
					console.error('[ERROR]'.red + ` In ${__filename}`, error);
				});
		}
	},
};