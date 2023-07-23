/* eslint-disable no-unused-vars */
// Const
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');
const MongoStore = require('connect-mongo');
const compression = require('compression');
const cors = require('cors');
const fs = require('fs');
const https = require('https');
const { EmbedBuilder, WebhookClient, codeBlock } = require('discord.js');

const accountRoute = require('./Routes/account');
const authRoute = require('./Routes/auth');
const birthdayRoute = require('./Routes/birthday');
const dashboardRoute = require('./Routes/dashboard');
const downloadRoute = require('./Routes/download');
const gameRoute = require('./Routes/game');
const homeRoute = require('./Routes/home');
const movieRoute = require('./Routes/movie');
const supportRoute = require('./Routes/support');

require('dotenv').config();
require('./Strategies/discord');
require('colors');
require('./Databases/connect');

const httpPort = process.env.PORT;
const httpsPort = process.env.SPORT;
let ports = 3000;
const { color } = require('../config.json');

// App
const app = express();

const options = {
	key: fs.readFileSync('./Certificates/localhost-key.pem'),
	cert: fs.readFileSync('./Certificates/localhost.pem'),
};
const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

app.use(session({
	name: 'discord.oath2',
	secret: `${process.env.SECRET}`,
	resave: false,
	saveUninitialized: false,
	cookie: {
		maxAge: 60000 * 60 * 24,
	},
	store: MongoStore.create({
		mongoUrl: `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`,
		autoRemove: 'interval',
		collectionName: 'sessions',
		dbName: 'database',
		autoRemoveInterval: 1,
		ttl: 14 * 24 * 60 * 60,
		touchAfter: 24 * 60 * 60,
		crypto: {
			secret: 'squirrel',
		},
	}),
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './Views'));
app.use(express.static(path.join(__dirname, './Public')));

app.use(passport.initialize());
app.use(passport.session());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(cors());

app.enable('trust proxy');

// Error handling middleware
app.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

let code = 0;

app.get('/ping', (req, res) => {
	code++;
	const embed = new EmbedBuilder()
		.setTitle(`✅・Web Ping (${code})`)
		.addFields([
			{
				name: 'Success',
				value: codeBlock('Web Ping Done.'),
			},
		])
		.setColor(color.green);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
	res.end();
});

app.use('/account', accountRoute);
app.use('/auth', authRoute);
app.use('/birthday', birthdayRoute);
app.use('/dashboard', dashboardRoute);
app.use('/download', downloadRoute);
app.use('/game', gameRoute);
app.use('/movie', movieRoute);
app.use('/support', supportRoute);
app.use('/', homeRoute);

app.use(function(req, res, next) {
	res.status(404).render('error/404');
});

// Development
startServer(httpsPort);

function startServer(port) {
	const server = https.createServer(options, app);
	server.once('error', (err) => {
		if (err.code === 'EADDRINUSE') {
			ports++;
			startServer(ports, true);
		}
	});


	server.listen(port, () => {
		if (port === '443') {
			console.log('[ON]'.green + ` Listening on  https://localhost or https://localhost:${port}`);
		}
		else {
			console.log('[ON]'.green + ` Listening on https://localhost:${port}`);
		}
	});

	// app.listen(httpPort, () => {
	// 	console.log('[ON]'.green + ` Listening on http:/localhost:${httpPort}`);
	// });
}