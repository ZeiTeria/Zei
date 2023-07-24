const { EmbedBuilder } = require('discord.js');
const epicGameSchema = require('../Databases/Models/epicGames');
const configSchema = require('../Databases/Models/config');
const axios = require('axios');
require('colors');
require('dotenv').config();

async function checkTime(client) {
	const delay = 5 * 60 * 1000;

	configSchema.create({
		ID: 1,
		EpicGamesDate: '2023-07-27T15:00:00.000Z',
	});

	setInterval(async () => {
		const date = await configSchema.findOne({ ID: 1 });

		const nextNotificationDate = new Date(date.EpicGamesDate);
		const currentDate = new Date();

		if (nextNotificationDate <= currentDate || !nextNotificationDate) {
			const gamesData = await fetchFreeEpicGamesData();
			await runCheckAndSendNotification(client, gamesData);
		}
	}, delay);
}

async function checkAndSendNotification(client, guildId, gamesData) {
	const data = await epicGameSchema.findOne({ Guild: guildId });

	const channelId = data.Channel;

	if (!data || !channelId) return;

	await sendNotification(client, channelId, gamesData);
}

async function fetchFreeEpicGamesData() {
	const options = {
		method: 'GET',
		url: 'https://free-epic-games.p.rapidapi.com/free',
		headers: {
			'X-RapidAPI-Key': process.env.EPIC_GAMES,
			'X-RapidAPI-Host': 'free-epic-games.p.rapidapi.com',
		},
	};

	try {
		const response = await axios.request(options);
		return response.data.freeGames.current;
	}
	catch (error) {
		if (error.response && error.response.data && error.response.data.message) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error.response.data.message);
		}
		else {
			console.log('[ERROR]'.red + ` In ${__filename}`, error.message);
		}
	}
}

async function runCheckAndSendNotification(client, gamesData) {
	const datas = await epicGameSchema.find();
	if (!datas) return;

	datas.forEach(async (data) => {
		checkAndSendNotification(client, data.Guild, gamesData);
	});
}

async function sendNotification(client, channelId, gamesData) {
	const channel = client.channels.cache.get(channelId);

	if (!channel) return;

	gamesData.forEach(async game => {
		let thumbnailUrl;
		for (const keyImage of game.keyImages) {
			if (keyImage.type === 'Thumbnail') {
				thumbnailUrl = keyImage.url;
				break;
			}
		}

		let startDate = game.promotions.promotionalOffers[0].promotionalOffers[0].startDate ?? null;
		let endDate = game.promotions.promotionalOffers[0].promotionalOffers[0].endDate ?? null;
		let dateObj = new Date(startDate);
		startDate = dateObj.toLocaleString('en-us', {
			timeZone: 'UTC',
		});
		dateObj = new Date(endDate);
		endDate = dateObj.toLocaleString('en-us', {
			timeZone: 'UTC',
		});

		const embed = new EmbedBuilder()
			.setTitle(`🆓・${game.title}`)
			.setDescription('New Free Games On Epic Games')
			.setColor(client.color.green)
			.setThumbnail(thumbnailUrl)
			.addFields({ name: 'Description', value: `${game.description ?? null}` })
			.addFields({ name: 'Original Price', value: `${game.price.totalPrice.fmtPrice.originalPrice ?? null}`, inline: true })
			.addFields({ name: 'Start Date', value: `${startDate} UTC`, inline: true })
			.addFields({ name: 'End Date', value: `${endDate} UTC`, inline: true });

		channel.send({
			embeds: [embed],
			ephemeral: false,
		});

		const date = game.promotions.upcomingPromotionalOffers[0].promotionalOffers[0].startDate;
		if (date) {
			await configSchema.findOneAndUpdate(
				{ ID: 1 },
				{ EpicGamesDate: date },
				{
					new: true,
					upsert: true,
				},
			);
		}
	});
}

module.exports = {
	checkTime,
	checkAndSendNotification,
	fetchFreeEpicGamesData,
	runCheckAndSendNotification,
	sendNotification,
};
