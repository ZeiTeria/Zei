/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */

const fileInput = document.getElementById('fileInput');
const fileButton = document.getElementById('fileButton');
const filePreview = document.getElementById('filePreview');
const submitButton = document.getElementById('submitButton');
const bugDescription = document.getElementById('bugDescriptionInput');
filePreview.classList.add('is-hidden');
let selectedFiles = [];
let isSubmitting = false;
const submitTimeout = 30000;

fileInput.addEventListener('change', handleFileSelect);

function createRemoveButton(container, file) {
	const removeButton = document.createElement('button');
	removeButton.classList.add('remove-button');
	removeButton.innerHTML = '<i class="fas fa-times"></i>';
	removeButton.addEventListener('click', function() {
		const index = selectedFiles.indexOf(file);
		if (index !== -1) {
			selectedFiles.splice(index, 1);
			updatePreview();
		}
	});
	return removeButton;
}

function clearFormFields() {
	bugDescription.value = '';
	fileInput.value = '';
	selectedFiles = [];
	updatePreview();
}

function handleFileSelect(event) {
	const newSelectedFiles = Array.from(event.target.files);

	if (selectedFiles.length + newSelectedFiles.length > 10) {
		alert('Cannot exceed 10 files');
		return;
	}

	selectedFiles = selectedFiles.concat(newSelectedFiles);
	updatePreview();
}

function handleBugReportSubmission() {
	const hasBugDescription = bugDescription.value.trim() !== '';
	const hasSelectedFiles = selectedFiles.length > 0;

	if (!hasBugDescription && !hasSelectedFiles) {
		alert('Please provide a bug description or upload a file');
		return false;
	}

	if (bugDescription.value.length > 4096) {
		alert('Bug description can\'t exceed 4096 characthers');
		return false;
	}

	const currentTime = Date.now();
	const lastSubmitTime = localStorage.getItem('bugReportSubmitTime');

	if (!lastSubmitTime || currentTime - lastSubmitTime > submitTimeout) {
		localStorage.setItem('bugReportSubmitTime', currentTime);
		return true;
	}
	else {
		alert('Please wait 30 seconds before submitting another bug report.');
		return false;
	}
}

function isArchiveFile(file) {
	const allowedExtensions = [
		'.001',
		'.7z',
		'.ace',
		'.alz',
		'.a',
		'.ar',
		'.arc',
		'.arj',
		'.bz',
		'.bz2',
		'.cab',
		'.cbz',
		'.cbr',
		'.cpt',
		'.dmg',
		'.egg',
		'.gz',
		'.gzipped',
		'.jar',
		'.iso',
		'.jar',
		'.lbr',
		'.lha',
		'.lzh',
		'.lz',
		'.lzo',
		'.lzma',
		'.lrz',
		'.pak',
		'.pkg',
		'.rar',
		'.rpm',
		'.sqx',
		'.sit',
		'.sitx',
		'.tar',
		'.tar.Z',
		'.tar.bz2',
		'.tar.gz',
		'.tar.lz',
		'.tar.lzma',
		'.tar.lzo',
		'.tar.xz',
		'.tbz',
		'.tbz2',
		'.tgz',
		'.taz',
		'.tlz',
		'.tpz',
		'.tz',
		'.txz',
		'.uue',
		'.war',
		'.xap',
		'.xar',
		'.xpi',
		'.zip',
		'.zipx',
		'.zab',
		'.zpa',
		'.zpi',
		'.ztd',
		'.zoo',
		'.zz',
	];
	const fileName = file.name.toLowerCase();
	return allowedExtensions.some(ext => fileName.endsWith(ext));
}

function sendBugReport(event, discordId, avatarURL, username, webhookURL) {
	event.preventDefault();

	submitButton.classList.add('is-loading');

	const to = handleBugReportSubmission();

	if (!to) return submitButton.classList.remove('is-loading');

	isSubmitting = true;

	const payload = new FormData();

	// Construct the payload_json part
	const payloadJson = {
		username: `${username}`,
		avatar_url: `${avatarURL}`,
		content: '**Bug Report:**',
		embeds: [{
			description: `${bugDescription.value}`,
			color: 16742156,
			footer: {
				text: `User Id: ${discordId}`,
			},
			timestamp: new Date().toISOString(),
		}],
	};

	payload.append('payload_json', JSON.stringify(payloadJson));

	// Append the attachment files
	for (let i = 0; i < selectedFiles.length; i++) {
		const file = selectedFiles[i];
		payload.append(`files[${i}]`, file, file.name);
	}

	fetch(webhookURL, {
		method: 'POST',
		body: payload,
	})
		.then(response => {
			if (response.ok) {
				alert('Bug report submitted successfully!');
			}
		})
		.catch(error => {
			alert('An error occurred while submitting the bug report.');
		})
		.finally(() => {
			submitButton.classList.remove('is-loading');
			clearFormFields();
			setTimeout(() => {
				isSubmitting = false;
			}, submitTimeout);
		});
}

function updatePreview() {
	filePreview.innerHTML = '';

	// Limit the number of files to 10
	const filesToDisplay = selectedFiles.slice(0, 10);

	for (let i = 0; i < filesToDisplay.length; i++) {
		const file = filesToDisplay[i];
		const fileReader = new FileReader();

		fileReader.onload = function(event) {
			const previewContainer = document.createElement('div');
			previewContainer.classList.add('file-preview-item');

			const imgContainer = document.createElement('div');
			imgContainer.classList.add('image-container');

			if (file.type.includes('image')) {
				const imgElement = document.createElement('img');
				imgElement.src = event.target.result;
				imgElement.classList.add('preview-icon');
				imgContainer.appendChild(imgElement);
			}
			else if (isArchiveFile(file)) {
				const zipIcon = document.createElement('img');
				zipIcon.src = '/Images/archive.png';
				zipIcon.classList.add('preview-icon', 'logo');
				imgContainer.appendChild(zipIcon);
			}
			else {
				const fileIcon = document.createElement('i');
				fileIcon.classList.add('fas', 'fa-file', 'preview-icon');
				imgContainer.appendChild(fileIcon);
			}

			const removeButton = createRemoveButton(previewContainer, file);
			removeButton.classList.add('remove-button');

			previewContainer.appendChild(imgContainer);
			previewContainer.appendChild(removeButton);

			filePreview.appendChild(previewContainer);
		};

		fileReader.readAsDataURL(file);
	}

	if (selectedFiles.length >= 10) {
		fileButton.classList.add('disabled');
	}
	else if (selectedFiles.length === 0) {
		filePreview.classList.add('is-hidden');
	}
	else {
		filePreview.classList.remove('is-hidden');
		fileButton.classList.remove('disabled');
	}
}
