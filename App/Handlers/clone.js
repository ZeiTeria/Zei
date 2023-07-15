async function cloneMsg(options = {}) {
	if (!options.message) throw new TypeError('Clone Failed! You must specify your message when cloning a message (message: message object).');
	if (!options.channel) throw new TypeError('Clone Failed! You must specify which channel you want your message to be sent to (channel: channel object).');

	let author = options.message.author.username;

	if (options.customAuthor) {
		author = options.customAuthor.replace('{guild_name}', options.message.guild.name).replace('{username}', options.message.author.username).replace('{user_id}', options.message.author.id).replace('{guild_id}', options.message.guild.id);
	}

	// Cloning

	if (options.spoof) {

		if (options.message.content && options.message.content !== '') {

			if (options.message.attachments.size > 0) {

				const attachment = `${options.message.attachments.first()?.url}`;
				if (options.message.embeds) {

					try {
						options.channel.createWebhook({
							name: author,
							avatar: options.message.author.displayAvatarURL({ dynamic: true }),

						}).then((webhook) => {

							webhook.send({ content: `${options.message.content} \n\n${attachment}`, embeds: options.message.embeds });

							setTimeout(() => {
								webhook.delete();
							}, 3000);

						});
					}
					catch {
						throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
					}

				}
				else {

					try {
						options.channel.createWebhook({
							name: author,
							avatar: options.message.author.displayAvatarURL({ dynamic: true }),

						}).then((webhook) => {

							webhook.send({ content: `${options.message.content} \n\n${attachment}` });

							setTimeout(() => {
								webhook.delete();
							}, 3000);

						});
					}
					catch {
						throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
					}


				}

			}
			else if (options.message.embeds) {

				try {
					options.channel.createWebhook({
						name: author,
						avatar: options.message.author.displayAvatarURL({ dynamic: true }),

					}).then((webhook) => {

						webhook.send({ content: `${options.message.content}`, embeds: options.message.embeds });

						setTimeout(() => {
							webhook.delete();
						}, 3000);

					});
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}
			else {

				try {
					options.channel.createWebhook({
						name: author,
						avatar: options.message.author.displayAvatarURL({ dynamic: true }),

					}).then((webhook) => {

						webhook.send({ content: `${options.message.content}` });

						setTimeout(() => {
							webhook.delete();
						}, 3000);

					});
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}

		}
		else if (options.message.attachments.size > 0) {

			const attachment = `${options.message.attachments.first()?.url}`;
			if (options.message.embeds) {

				try {
					options.channel.createWebhook({
						name: author,
						avatar: options.message.author.displayAvatarURL({ dynamic: true }),

					}).then((webhook) => {

						webhook.send({ content: `${attachment}`, embeds: options.message.embeds });

						setTimeout(() => {
							webhook.delete();
						}, 3000);

					});
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}
			else {
				try {
					options.channel.createWebhook({
						name: author,
						avatar: options.message.author.displayAvatarURL({ dynamic: true }),

					}).then((webhook) => {

						webhook.send({ content: `${attachment}` });

						setTimeout(() => {
							webhook.delete();
						}, 3000);

					});
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}

		}
		else if (options.message.embeds) {

			try {

				options.channel.createWebhook({
					name: author,
					avatar: options.message.author.displayAvatarURL({ dynamic: true }),

				}).then((webhook) => {

					webhook.send({ embeds: options.message.embeds });

					setTimeout(() => {
						webhook.delete();
					}, 3000);

				});

			}
			catch {
				throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
			}

		}
		else {
			throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
		}

	}
	else if (options.message.content && options.message.content !== '') {

		if (options.message.attachments.size > 0) {

			const attachment = `${options.message.attachments.first()?.url}`;
			if (options.message.embeds) {

				try {
					await options.channel.send({ content: `${options.message.content} \n\n${attachment}`, embeds: options.message.embeds });
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}
			else {

				try {
					await options.channel.send({ content: `${options.message.content} \n\n${attachment}` });
				}
				catch {
					throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
				}

			}

		}
		else if (options.message.embeds) {

			try {
				await options.channel.send({ content: `${options.message.content}`, embeds: options.message.embeds });
			}
			catch {
				throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
			}

		}
		else {

			try {
				await options.channel.send({ content: `${options.message.content}` });
			}
			catch {
				throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
			}

		}

	}
	else if (options.message.attachments.size > 0) {

		const attachment = `${options.message.attachments.first()?.url}`;
		if (options.message.embeds) {

			try {
				await options.channel.send({ content: `${attachment}`, embeds: options.message.embeds });
			}
			catch {
				throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
			}

		}
		else {

			try {
				await options.channel.send({ content: `${attachment}` });
			}
			catch {
				throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
			}

		}

	}
	else if (options.message.embeds) {

		try {
			await options.channel.send({ embeds: options.message.embeds });
		}
		catch {
			throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
		}

	}
	else {
		throw new TypeError(`[CLONE ERROR] Couldn't clone that message! (Channel: ${options.channel.id} - Message: ${options.message.id})`);
	}

}

module.exports = { cloneMsg };