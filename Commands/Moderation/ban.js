const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const { moderationId } = require('../../config.json');

module.exports = {
    aliases: [],

	category: 'Moderation',
    
	cooldown: 10,
    
	data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Ban a member from the server.')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to ban')
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('The reason for banning')
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
        .setDMPermission(false),
    
    example: '/ban @World Test',

	usage: ['/ban [target] (reason)'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';

        const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Ban')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

        const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

        const ban = new EmbedBuilder()
            .setColor(interaction.client.color.red)
            .setTitle("Ban")
            .setDescription(`Banning **${target.username}**`)
            .addFields({ name : 'Reason', value : `**${reason}**`})
            .setTimestamp();    


        const response = await interaction.reply({
            content: `Are you sure you want to ban ${target.username} for reason: **${reason}**?`,
            components: [row],
            ephemeral: true,
        });

        const collectorFilter = i => i.user.id === interaction.user.id;

        try {
	        const confirmation = await response.awaitMessageComponent({ 
                filter: collectorFilter, 
                time: 60000 
            });

            if (confirmation.customId === 'confirm') {
                await interaction.guild.members.ban(target);
                await interaction.client.channels.cache.get(moderationId).send({ embeds : [ban] });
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