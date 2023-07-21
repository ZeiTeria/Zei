const { SlashCommandBuilder } = require('discord.js');
const qr = require('qrcode');
const tmp = require('tmp');
require('colors');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('qr')
		.setDescription('Generates a QR code.')
		.addStringOption(option =>
			option.setName('text')
				.setDescription('The text to encode in the QR code.')
				.setRequired(true),
		),

	example: '/qr hello there',

	usage: ['/qr [text]'],

	async execute(interaction) {
		try {
			const text = interaction.options.getString('text');
			const qrOutput = tmp.tmpNameSync({ postfix: '.png' });

			qr.toFile(qrOutput, text, { margin: 1 }, (error) => {
				if (error) {
					console.error(error);
					return interaction.reply({
						content: `${interaction.client.emotes.error} | An error occurred while generating the QR code.`,
						ephemeral: true,
					});
				}

				interaction.reply({
					content: 'Here it is:',
					files: [{
						attachment: qrOutput,
						name: 'qr.png',
					}],
					ephemeral: false,
				});
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			interaction.reply({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};