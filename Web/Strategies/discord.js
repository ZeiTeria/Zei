const passport = require('passport');
const { Strategy } = require('passport-discord');
require('dotenv').config();

const discordUserSchema = require('../Databases/Models/discordUser');

passport.serializeUser((user, done) => {
	done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
	const user = await discordUserSchema.findById(id);
	if (user) {
		done(null, user);
	}
});

passport.use(new Strategy({
	clientID: process.env.CLIENT,
	clientSecret: process.env.SECRET,
	callbackURL: process.env.REDIRECT,
	scope: [
		'identify',
		'guilds',
	],
}, async (accessToken, refreshToken, profile, done) => {
	try {
		const user = await discordUserSchema.findOne({
			discordId: profile.id,
		});
		let avatarUrl;

		if (!profile.avatar) {
			avatarUrl = 'https://cdn.discordapp.com/embed/avatars/0.png';
		}
		else {
			avatarUrl = `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.webp`;
		}

		if (user) {
			const userDataChanged = JSON.stringify(user.toObject()) !== JSON.stringify(profile);

			if (userDataChanged) {
				user.username = profile.username;
				user.guilds = profile.guilds;
				user.avatarURL = avatarUrl;
				user.date = new Date();
				await user.save();
			}

			done(null, user);
		}
		else {
			const newUser = await discordUserSchema.create({
				discordId: profile.id,
				username: profile.username,
				guilds: profile.guilds,
				avatarURL: avatarUrl,
				date: new Date(),
			});
			const savedUser = await newUser.save();
			done(null, savedUser);
		}
	}
	catch (err) {
		console.log(err);
		done(err, null);
	}
}));