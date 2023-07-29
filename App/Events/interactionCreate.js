const { Collection, EmbedBuilder, Events, WebhookClient, codeBlock } = require('discord.js');
const wait = require('node:timers/promises').setTimeout;
require('dotenv').config();

const { bugReport } = require('../Handlers/modal');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

const developerUserSchema = require('../Databases/Models/developerUser');

module.exports = {
	name: Events.InteractionCreate,

	async execute(interaction) {
		// SlashCommands
		if (interaction.isChatInputCommand()) {
			const command = interaction.client.commands.get(interaction.commandName) || interaction.client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(interaction.commandName));

			if (!command) {
				console.error(`${interaction.client.emotes.error} | No command matching ${interaction.commandName} was found.`);
				return;
			}

			if ((command.category === 'Developer' || command.isDeveloper)) {
				const userDoc = await developerUserSchema.find();
				const userArray = userDoc.map(user => user.ID);

				if (!userArray.includes(`${interaction.user.id}`)) {
					return interaction.reply({
						content: `${interaction.client.emotes.error} | This command can only be used by certain users.`,
						ephemeral: true,
					});
				}
			}

			// if (command.isShard) {
			// 	return interaction.reply({
			// 		content: `${interaction.client.emotes.error} | The bot must be run using shard.js.`,
			// 		ephemeral: true });
			// }

			if (command.inVoiceChannel && !interaction.member.voice.channel) {
				return interaction.reply({ content: `${interaction.client.emotes.error} | You must be in a voice channel to use this command.`, ephemeral: true });
			}

			const { cooldowns } = interaction.client;

			if (!cooldowns.has(command.data.name)) {
				cooldowns.set(command.data.name, new Collection());
			}

			const now = Date.now();
			const timestamps = cooldowns.get(command.data.name);
			const defaultCooldownDuration = 3;
			const cooldownAmount = (command.cooldown ?? defaultCooldownDuration) * 1000;

			if (timestamps.has(interaction.user.id)) {
				const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;

				if (now < expirationTime) {
					const expiredTimestamp = Math.round(expirationTime / 1000);
					await interaction.reply({ content: `Please wait, you are on a cooldown for \`${command.data.name}\`. You can use it again <t:${expiredTimestamp}:R>.`, ephemeral: true });
					await wait(10000);
					return interaction.deleteReply();
				}
			}

			timestamps.set(interaction.user.id, now);
			setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

			try {
				await command.execute(interaction);
			}
			catch (error) {
				console.error('[ERROR]'.red + ` Error executing ${interaction.commandName}`, error);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Interaction Commands')
					.addFields(
						{
							name: 'Name',
							value: codeBlock(`Error executing ${interaction.commandName}`),
						},
						{
							name: 'Error',
							value: codeBlock(error),
						},
					)
					.setColor(interaction.client.color.red);

				botLogChannel.send({
					username: `${interaction.client.user.username}`,
					embeds: [embed],
				});
			}
		}

		// Apps
		else if (interaction.isContextMenuCommand()) {
			const command = interaction.client.commands.get(interaction.commandName) || interaction.client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(interaction.commandName));

			try {
				await command.execute(interaction);
			}
			catch (error) {
				console.error('[ERROR]'.red + ` Error executing ${interaction.commandName}`, error);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Context Menu Commands')
					.addFields(
						{
							name: 'Name',
							value: codeBlock(`Error executing ${interaction.commandName}`),
						},
						{
							name: 'Error',
							value: codeBlock(error),
						},
					)
					.setColor(interaction.client.color.red);

				botLogChannel.send({
					username: `${interaction.client.user.username}`,
					embeds: [embed],
				});
			}
		}

		else if (interaction.isModalSubmit()) {
			if (interaction.customId === 'bugreport') bugReport(interaction);
		}

		// Button Commands
		// else if (interaction.isButton()) {}

		// Menu Commands
		// else if (interaction.isStringSelectMenu()) {}

		// else if (interaction.isSelectMenu()) {
		// 	if (interaction.customId === 'helpMenu') {
		// 		const selectedCategory = interaction.values[0];
		// 	}
		// }

		// AutoComplete
		else if (interaction.isAutocomplete()) {
			const command = interaction.client.commands.get(interaction.commandName);

			if (!command) {
				console.error(`No command matching ${interaction.commandName} was found.`);
				return;
			}

			try {
				await command.autocomplete(interaction);
			}
			catch (error) {
				console.error('[ERROR]'.red + ` Error executing ${interaction.commandName}`, error);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Auto Complete Commands')
					.addFields(
						{
							name: 'Name',
							value: codeBlock(`Error executing ${interaction.commandName}`),
						},
						{
							name: 'Error',
							value: codeBlock(error),
						},
					)
					.setColor(interaction.client.color.red);

				botLogChannel.send({
					username: `${interaction.client.user.username}`,
					embeds: [embed],
				});
			}
		}
	},
};