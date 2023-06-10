const { SlashCommandBuilder } = require('discord.js');
const qr = require('qrcode');
const tmp = require('tmp');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('qr')
        .setDescription('Generates a QR code.')
		.addStringOption(option =>
            option.setName('text')
                .setDescription('The text to encode in the QR code.')
                .setRequired(true)
        ),

    example: '/qr hello there',

	usage: ['/qr [text]'],
	
	async execute(interaction) {
		const text = interaction.options.getString('text');

        try {
            const qrOutput = tmp.tmpNameSync({ postfix: '.png' });

            qr.toFile(qrOutput, text, { margin: 1 }, (error) => {
                if (error) {
                    console.error(error);
                    return interaction.reply({
                        content: `${interaction.client.emotes.error} | An error occurred while generating the QR code.`,
                        ephemeral: true
                    });
                }

                interaction.reply({
                    content: 'Here it is:',
                    files: [{
                        attachment: qrOutput,
                        name: 'qr.png'
                    }],
                    ephemeral: false,
                });
            });
        } catch (error) {
            console.error(error);
            interaction.reply({
                content: `${interaction.client.emotes.error} | An error occurred while generating the QR code.`,
                ephemeral: true,
            });
        }
	},
};