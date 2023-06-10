const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const moment = require('moment');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('npm')
		.setDescription('Searches for an npm package.')
		.addStringOption(option =>
            option.setName('query')
                .setDescription('The search term for the npm package.')
                .setRequired(true)
        ),

    example: '/npm discord.js',

	usage: ['/npm [query]'],
	
	async execute(interaction) {
		const query = interaction.options.getString('query');
        try {
            const response = await fetch(`https://registry.npmjs.com/${query.toLowerCase()}`);
            const body = await response.json();

            const version = body.versions[body['dist-tags'].latest];
            let deps = version.dependencies ? Object.keys(version.dependencies) : null;
            let maintainers = body.maintainers.map(user => user.name);
            let github = version.repository.url;
            let gitshort = github.slice(23, -4);
            if (maintainers.length > 10) {
                const len = maintainers.length - 10;
                maintainers = maintainers.slice(0, 10);
                maintainers.push(`...${len} more.`);
            }
            if (deps && deps.length > 10) {
                const len = deps.length - 10;
                deps = deps.slice(0, 10);
                deps.push(`...${len} more.`);
            }
            
            function customTemplate(duration) {
                return duration.asSeconds() >= 86400 ? "w [weeks], d [days]" : "h [hrs], m [mins], s [secs]";
            }
  
            let updated = moment.duration(Date.now() - new Date(body.time[body['dist-tags'].latest]).getTime());
            const formattedDuration = moment.utc(updated.asMilliseconds()).format(customTemplate(updated));
  
            const embed = new EmbedBuilder()
                .setColor(interaction.client.color.red)
                .setThumbnail('https://i.imgur.com/8DKwbhj.png')
                .setTitle(`${body.name} - npmjs Package Information`)
                .setDescription(`${version.description || 'No description.'}`)
                .addFields({name:'Last Modified', value:`${formattedDuration} ago`, inline: true})
                .addFields({name:'Version', value: `${body['dist-tags'].latest}`, inline: true})
                .addFields({name:'License', value: `${body.license}`, inline: true})
                .addFields({name:'Maintainers', value: maintainers.join(', ')})
                .addFields({name:'Dependencies', value: `${deps && deps.length ? deps.join(', ') : '*None*'}`, inline: true})
                .addFields({name:'NPMjs Package', value: `[https://www.npmjs.com/package/${query.toLowerCase()}](https://www.npmjs.com/package/${query.toLowerCase()})`, inline: true})
                .addFields({name:'Github Repository', value: `[https://www.github.com/${gitshort}](https://www.github.com/${gitshort})`, inline: true});

            await interaction.reply({
                embeds: [embed],
                ephemeral: false,
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: `${interaction.client.emotes.error} | Could not find any results.`,
                ephemeral: true,
            });
        }
	},
};