const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const { moderationId } = require('../../config.json');

module.exports = {
    aliases: [],

	category: 'Moderation',

	cooldown: 10,
    
	data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Select a member and kick them!')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to kick')
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('The reason for kicking')
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
        .setDMPermission(false),

    example: '/kick @World Test',

	usage: ['/kick [target] (reason)'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';

        const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Kick')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

        const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

        const kick = new EmbedBuilder()
            .setColor(interaction.client.color.red)
            .setTitle("Kick")
            .setDescription(`Kicking **${target.username}**`)
            .addFields({ name : 'Reason', value : `**${reason}**`})
            .setTimestamp();    

        const response = await interaction.reply({
            content: `Are you sure you want to kick ${target.username} for reason: **${reason}**?`,
            components: [row],
            ephemeral: true,
        });

        const collectorFilter = i => i.user.id === interaction.user.id;

        try {
	        const confirmation = await response.awaitMessageComponent({ filter: collectorFilter, time: 60000 });

            if (confirmation.customId === 'confirm') {
                await interaction.guild.members.kick(target);
                await interaction.client.channels.cache.get(moderationId).send({ embeds : [kick] });
                await confirmation.update({
                    content: `${interaction.client.emotes.success} | Done!`, 
                    components: [],
                    ephemeral: false,
                });
            } else if (confirmation.customId === 'cancel') {
                await confirmation.update({ 
                    content: `${interaction.client.emotes.error} | Action cancelled`, 
                    components: [],
                    ephemeral: false,
                });
            }

        } catch (e) {
	        await interaction.editReply({
                content: `${interaction.client.emotes.error} | Confirmation not received within 1 minute, cancelling`,
                components: [],
                ephemeral: true,
            });
        }
	},
};