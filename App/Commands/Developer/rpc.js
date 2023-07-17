/* eslint-disable quotes */
const { SlashCommandBuilder } = require('discord.js');
const discordRPC = require('discord-rpc');
const RPC = new discordRPC.Client({
	transport: 'ipc',
});
require('dotenv').config();
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('rpc')
		.setDescription('Play Rich Presence on your account.')
		.addStringOption(option => {
			option
				.setName('mode')
				.setDescription('Turn On Or Off The RPC');
		}),

	usage: ['/rpc'],

	isDeveloper: true,

	async execute(interaction) {
		async function setActivity() {
			if (!RPC) return;

			RPC.setActivity({
				details: `Developing Zei`,
				state: `Making New Commands`,
				startTimestamp: Date.now(),
				largeImageKey: `coding`,
				largeImageText: `Coding`,
				smallImageKey: `visual_studio_code`,
				smallImageText: `In Visual Studio Code`,
				instance: false,
				buttons: [
					{
						label: `Youtube`,
						url: `https://www.youtube.com/channel/UCLJZNSHXro0A4JJn7sBFl-Q`,
					},
				],
			});
		}

		RPC.on('ready', async () => {
			setActivity();

			setInterval(() => {
				setActivity();
			}, 15 * 1000);
		});

		RPC.login({
			clientId: process.env.CLIENT,
		})
			.catch(error => {
				console.error('[ERROR]'.red, error);
				interaction.reply({
					content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
					ephemeral: true,
				});
			});

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};