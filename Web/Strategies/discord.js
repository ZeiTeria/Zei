const passport = require('passport');
const { Strategy } = require('passport-discord');
require('dotenv').config();

const discordUserSchema = require('../../Models/discordUser');
const clientRedirect = '/auth/redirect';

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
	callbackURL: clientRedirect,
	scope: [
		'identify',
		'guilds',
	],
}, async (accessToken, refreshToken, profile, done) => {
	try {
		const user = await discordUserSchema.findOne({
			discordId: profile.id,
		});
		if (user) {
			const userDataChanged = JSON.stringify(user.toObject()) !== JSON.stringify(profile);

			if (userDataChanged) {
				user.username = profile.username;
				user.guilds = profile.guilds;
				user.avatar = profile.avatar;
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
				avatar: profile.avatar,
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