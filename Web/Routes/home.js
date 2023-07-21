/* eslint-disable no-unused-vars */
const { Router } = require('express');
require('dotenv').config();
const router = Router();
require('colors');

const guildSchema = require('../Databases/Models/guild');

router.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

router.get('/', async (req, res) => {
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

		if (req.user) {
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
		else {
			const option = {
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
			res.render('main', option);
		}
	}
	catch (error) {
		console.error('[ERROR]'.red + ` ${error}`);
		res.status(500).render('500');
	}
});

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;