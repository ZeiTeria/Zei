const { Router } = require('express');
require('dotenv').config();
const router = Router();

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.redirect('/');
	}
}

router.get('/', isAuthorized, (req, res) => {
	res.render('support', {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: req.user.guilds,
		avatarURL: `https://cdn.discordapp.com/avatars/${req.user.discordId}/${req.user.avatar}.webp`,
		webhookURL: process.env.WEBHOOK,
	});
});


module.exports = router;