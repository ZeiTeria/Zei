// Const
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');

const { port } = require('../../config.json');
const authRoute = require('./routes/auth');
const dashboardRoute = require('./routes/dashboard');

require('dotenv').config();
require('./database/database');
require('./stategies/discord');

// App
const app = express();

function isAuthorized(req, res, next) {
	if (req.user) {
		res.redirect('/dashboard');
	}
	else {
		next();
	}
}

app.use(session({
	secret: 'SDGHWYANYHGWEDNSADUWHASDJWADW',
	cookie: {
		maxAge: 60000 * 60 * 24,
	},
	resave: false,
	saveUninitialized: false,
	name: 'discord.oath2',
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './views'));
app.use(express.static(path.join(__dirname, './public')));

app.use(passport.initialize());
app.use(passport.session());

app.use('/dashboard', dashboardRoute);
app.use('/auth', authRoute);
app.use('/', isAuthorized, (req, res) => {
	res.render('home');
});

// Listen
app.listen(port, () => {
	console.log(`Listening on http:/localhost:${port}`);
});