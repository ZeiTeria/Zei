const { ActionRowBuilder, ComponentType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder, StringSelectMenuBuilder } = require('discord.js');
require('dotenv').config();

const developerUserSchema = require('../../Databases/Models/developerUser');

module.exports = {
	aliases: [],

	category: 'Utility',

	cooldown: 5,

	data: new SlashCommandBuilder()
		.setName('help')
		.setDescription('Display a list of available commands and their usage for Zei.'),

	usage: ['/help'],

	async execute(interaction) {
		const emojis = {
			apps: '🧩',
			developer: '🧪',
			fun: '🎉',
			game: '🎮',
			moderation: '⚒️',
			music: '🎵',
			setup: '➕',
			utility: '🔧',
		};

		// async function getCommand(name) {
		// 	const commands = await interaction.client.application.commands.fetch();
		// 	const command = commands.find(cmd => cmd.name === name);
		// 	return command ? command.id : null;
		// }

		function formatString(str) {
			return `${str[0].toUpperCase()}${str.slice(1).toLowerCase()}`;
		}

		function components(state) {
			return new ActionRowBuilder()
				.addComponents(
					new StringSelectMenuBuilder()
						.setCustomId('help-menu')
						.setPlaceholder('Find a category.')
						.setDisabled(state)
						.addOptions(
							categories.map((cmd) => {
								return {
									label: cmd.directory,
									value: cmd.directory.toLowerCase(),
									description: `Commands from ${cmd.directory} category.`,
									emoji: emojis[cmd.directory.toLowerCase() || null],
								};
							}),
						),
				);
		}

		function filter(interactions) {
			return interactions.user.id === interactions.member.id;
		}

		let directories = [
			...new Set(interaction.client.commands.map((cmd) => cmd.category)),
		];

		const userDoc = await developerUserSchema.find();
		const userArray = userDoc.map(user => user.ID);

		if (!userArray.includes(`${interaction.user.id}`)) {
			directories = directories.filter((dir) => dir !== 'Developer' && dir !== 'Apps');
		}

		if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
			directories = directories.filter((dir) => dir !== 'Moderation' && dir !== 'Setup');
		}

		const categories = directories.map((dir) => {
			const getCommands = interaction.client.commands
				.filter((cmd) => cmd.category === dir && !cmd.isTest)
				.map((cmd) => {
					return {
						name: cmd.data.name,
						description: cmd.data.description,
						example: cmd.example,
						usage: cmd.usage,
					};
				});

			return {
				directory: formatString(dir),
				commands: getCommands,
			};
		});

		const embed = new EmbedBuilder()
			.setDescription('See list of commands by selecting a category down below!')
			.setColor(interaction.client.color.blue)
			.setAuthor({ name: `${interaction.client.user.username}\`s Commands`, iconURL: interaction.client.user.avatarURL() });


		await interaction.reply({
			embeds: [embed],
			components: [components(false)],
		});

		const collector = interaction.channel.createMessageComponentCollector({
			filter,
			ComponentType: ComponentType.StringSelect,
		});

		collector.on('collect', (interactions) => {
			const [directory] = interactions.values;
			const category = categories.find((x) => x.directory.toLowerCase() === directory);

			const categoryEmbed = new EmbedBuilder()
				.setTitle(`${emojis[directory.toLowerCase()] || null}・${formatString(directory)} commands`)
				.setDescription(`A list of all the commands category under ${directory}`)
				.setColor(interaction.client.color.green)
				.addFields(
					category.commands.map((cmd) => {
						let value = `• Description: \n${cmd.description}`;
						if (directory.toLowerCase() !== 'apps') {
							value += `\n• Usage: \n\`${cmd.usage.join(', ')}\``;
						}
						if (cmd.example) {
							value += `\n• Example: \n\`${cmd.example}\``;
						}
						// const commandId = await getCommand(cmd.name);

						// console.log(`${cmd.name} ${commandId}`);

						return {
							// name: `</${cmd.name}:${commandId}>`,
							name: `/${cmd.name}`,
							value: `${value}`,
							inline: true,
						};
					}),
				);

			interactions.update({
				embeds: [categoryEmbed],
			})
				.catch((error) => {
					if (error.code === 10062) {
						console.log('Unknown interaction error occurred:', error.message);
					}
					else {
						console.error('Interaction update error:', error);
					}
				});
		});

		collector.on('end', () => {
			interaction.edit({
				components: [components(true)],
			});
		});
	},
};