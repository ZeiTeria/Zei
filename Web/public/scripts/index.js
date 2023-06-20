/* eslint-disable no-undef */
document.addEventListener('DOMContentLoaded', () => {
	function openModal($el) {
		$el.classList.add('is-active');
	}
	function closeModal($el) {
		$el.classList.remove('is-active');
	}
	function closeAllModals() {
		(document.querySelectorAll('.modal') || []).forEach(($modal) => {
			closeModal($modal);
		});
	}
	function openBox($el) {
		$el.classList.remove('is-hidden');
	}
	function closeBox($el) {
		$el.classList.add('is-hidden');
	}
	function closeAllBox() {
		(document.querySelectorAll('.box') || []).forEach(($box) => {
			closeBox($box);
		});
	}
	(document.querySelectorAll('.guild-trigger') || []).forEach(($trigger) => {
		const modal = $trigger.dataset.target;
		const index = $trigger.dataset.index;
		const $target = document.getElementById(modal);
		const $box = document.getElementById(index);
		$trigger.addEventListener('click', () => {
			openModal($target);
			openBox($box);
		});
	});
	(document.querySelectorAll('.server-trigger') || []).forEach(($trigger) => {
		const modal = $trigger.dataset.target;
		const index = $trigger.dataset.index;
		const $target = document.getElementById(modal);
		const $box = document.getElementById(index);
		$trigger.addEventListener('click', () => {
			openModal($target);
			openBox($box);
		});
	});
	(document.querySelectorAll('.modal-background, .modal-close, .modal-card-head .delete, .modal-card-foot .button') || []).forEach(($close) => {
		const $target = $close.closest('.modal');
		$close.addEventListener('click', () => {
			closeModal($target);
			closeAllBox();
		});
	});
	document.addEventListener('keydown', (event) => {
		const e = event || window.event;
		if (e.keyCode === 27) {
			closeAllModals();
			closeAllBox();
		}
	});

	const toggleButton = document.getElementById('toggle-button');
	toggleButton.addEventListener('click', () => {
		document.body.classList.toggle('light-mode');
		const isLightMode = document.body.classList.contains('light-mode');
		localStorage.setItem('lightMode', isLightMode.toString());
		updateModeIcons(isLightMode);
	});
	const isLightMode = localStorage.getItem('lightMode') === 'true';
	document.body.classList.toggle('light-mode', isLightMode);
	updateModeIcons(isLightMode);
	function updateModeIcons(isLightModes) {
		const light = document.getElementById('light');
		const dark = document.getElementById('dark');
		const lightIcon = document.getElementById('light-icon');
		const darkIcon = document.getElementById('dark-icon');
		light.classList.toggle('is-hidden', !isLightModes);
		dark.classList.toggle('is-hidden', isLightModes);
		lightIcon.classList.toggle('is-hidden', isLightModes);
		darkIcon.classList.toggle('is-hidden', !isLightModes);
	}
});
