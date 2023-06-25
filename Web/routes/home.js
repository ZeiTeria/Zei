const { Router } = require('express');
require('dotenv').config();
const router = Router();
require('colors');

const guildSchema = require('../../Models/guild');

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.render('main');
	}
}

router.get('/', isAuthorized, async (req, res) => {
	try {
		const serverCount = await guildSchema.countDocuments({});
		const userCount = await guildSchema.aggregate([
			{
				$group: {
					_id: null,
					totalUsers: { $sum: '$users' },
				},
			},
		]);

		const option = {
			username: req.user.username,
			discordId: req.user.discordId,
			guilds: req.user.guilds,
			avatarURL: req.user.avatarURL,
			webhookURL: process.env.WEBHOOK,
			clientId: process.env.CLIENT,
			serverCount: serverCount,
			userCount: userCount[0].totalUsers,
			features: [
				{ name: 'Fun', description: 'There is a lot of Fun Commands' },
				{ name: 'Moderation', description: 'Powerful moderation features' },
				{ name: 'Music', description: 'Enjoy music with high-quality audio' },
				{ name: 'Setup', description: 'Easy setup and configuration' },
				{ name: 'Utility', description: 'Useful utility commands' },

			],
			commands: [
				{ name: 'mal', description: 'Information about anime base on my anime list database' },
				{ name: 'npm', description: 'Information about NPM package' },
				{ name: 'help', description: 'Display all commands that avaible' },
			],
		};
		res.render('home', option);
	}
	catch (error) {
		console.error('[ERROR]'.red + ` ${error}`);
		res.status(500).render('500');
	}
});

module.exports = router;