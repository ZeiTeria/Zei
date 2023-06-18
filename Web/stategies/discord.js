const passport = require('passport');
const { Strategy } = require('passport-discord');

const discordUserSchema = require('../../Models/discordUser');
const { clientId, clientRedirect } = require('../../config.json');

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
	clientID: clientId,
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
			done(null, user);
		}
		else {
			const newUser = await discordUserSchema.create({
				discordId: profile.id,
				username: profile.username,
				guilds: profile.guilds,
				avatar: profile.avatar,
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