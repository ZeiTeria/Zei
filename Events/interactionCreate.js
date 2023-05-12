const { Events, Collection } = require('discord.js');
const { userId }= require('../config.json')
const wait = require('node:timers/promises').setTimeout;

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction) {				
		//SlashCommands
		if (interaction.isChatInputCommand()) {
			const command = interaction.client.commands.get(interaction.commandName) ||  interaction.client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(interaction.commandName));

			if (!command) {
				console.error(`No command matching ${interaction.commandName} was found.`);
				return;
			}

			if (command.category === "Private" && interaction.user.id !== userId) {
				return interaction.reply({ content: 'This command can only be used by certain users.', ephemeral: true });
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
					await wait(3000);
					return interaction.deleteReply();
				}
			}
	
			timestamps.set(interaction.user.id, now);
			setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

			try {
				await command.execute(interaction);
			} catch (error) {
				console.error(`Error executing ${interaction.commandName}`);
				console.error(error);
			}
		} 
		
		//Button Commands
		else if (interaction.isButton()) {
		} 
		
		//Menu Commands
		else if (interaction.isStringSelectMenu()) {
			// respond to the select menu
		}
	},
};