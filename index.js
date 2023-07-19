/* eslint-disable no-unused-vars */
require('dotenv').config();
require('colors');

if (process.argv.includes('app')) {
	require('./App/index');
	process.env.PROCESS = 'app';
}

if (process.argv.includes('web')) {
	require('./Web/index');
	process.env.PROCESS = 'web';
}