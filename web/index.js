// Const
const express = require('express');
const session = require('express-session');
const passport = require('passport');

const { port } = require('../../config.json');
const authRoute = require('./routes/auth');
const dashboardRoute = require('./routes/dashboard');

require('dotenv').config();
require('./database/database');
require('./stategies/discord');

// App
const app = express();

app.use(session({
	secret: 'SDGHWYANYHGWEDNSADUWHASDJWADW',
	cookie: {
		maxAge: 60000 * 60 * 24,
	},
	resave: false,
	saveUninitialized: false,
	name: 'discord.oath2',
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/dashboard', dashboardRoute);
app.use('/auth', authRoute);

// Listen
app.listen(port, () => {
	console.log(`Listening on http:/localhost:${port}`);
});