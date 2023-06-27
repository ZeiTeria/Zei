/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
function playVideo() {
	const videoLink = document.getElementById('videoLink').value;
	const subtitleLink = document.getElementById('subtitleLink').value;
	const videoContainer = document.getElementById('videoContainer');

	// Clear previous video
	videoContainer.innerHTML = '';

	// Check the file extension
	const videoExtension = getFileExtension(videoLink);
	const subtitleExtension = getFileExtension(subtitleLink);

	if (videoExtension === 'm3u8') {
		// Create HTML video element
		const videoElement = document.createElement('video');
		videoElement.controls = true;
		videoElement.autoplay = true;

		// Create an instance of the HLS.js player
		const hls = new Hls();
		hls.loadSource(videoLink);
		hls.attachMedia(videoElement);

		if (subtitleExtension === 'vtt') {
			// Create track element for subtitles
			const trackElement = document.createElement('track');
			trackElement.kind = 'subtitles';
			trackElement.src = subtitleLink;
			trackElement.default = true;
			trackElement.srclang = 'en';

			// Append the track element to the video
			videoElement.appendChild(trackElement);
		}

		// Append the video element to the container
		videoContainer.appendChild(videoElement);
	}
	else {
		// Display an error message for unsupported video format
		videoContainer.textContent = 'Unsupported video format!';
	}
}

function getFileExtension(filename) {
	return filename.split('.').pop().toLowerCase();
}