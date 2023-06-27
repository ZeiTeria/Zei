/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */

document.addEventListener('DOMContentLoaded', () => {
	// Modal
	function openModal($el) {
		$el.classList.add('is-active');
	}
	function closeModal($el) {
		$el.classList.remove('is-active');
	}
	function closeAllModals() {
		const $modals = document.querySelectorAll('.modal');
		$modals.forEach(($modal) => {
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
		const $modals = document.querySelectorAll('.modal');
		$modals.forEach(($modal) => {
			const $boxes = $modal.querySelectorAll('.box');
			$boxes.forEach(($box) => {
				closeBox($box);
			});
		});
	}

	(document.querySelectorAll('.guild-trigger') || []).forEach(($trigger) => {
		const modal = $trigger.dataset.target;
		const box = $trigger.dataset.index;
		const $target = document.getElementById(modal);
		const $box = document.getElementById(box);
		$trigger.addEventListener('click', () => {
			openModal($target);
			openBox($box);
		});
	});
	(document.querySelectorAll('.server-trigger') || []).forEach(($trigger) => {
		const modal = $trigger.dataset.target;
		const box = $trigger.dataset.index;
		const $target = document.getElementById(modal);
		const $box = document.getElementById(box);
		$trigger.addEventListener('click', () => {
			openModal($target);
			openBox($box);
		});
	});
	(document.querySelectorAll('.modal-background, .modal-close, .modal-card-head .delete, .modal-card-foot .button') || []).forEach(($close) => {
		const $modal = $close.closest('.modal');
		$close.addEventListener('click', () => {
			closeModal($modal);
			closeAllBox();
		});
	});
	document.addEventListener('keydown', (event) => {
		const e = event || window.event;
		if (e.keyCode === 27) {
			closeAllBox();
			closeAllModals();
		}
	});

	// Light / Dark Mode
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
		light.classList.toggle('is-hidden', !isLightModes);
		dark.classList.toggle('is-hidden', isLightModes);
	}

	// Navbar Menu
	const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
	$navbarBurgers.forEach(el => {
		el.addEventListener('click', () => {
			const target = el.dataset.target;
			const $target = document.getElementById(target);
			el.classList.toggle('is-active');
			$target.classList.toggle('is-active');
		});
	});

	// Slider
	const slider = document.querySelector('.slider');
	let slideIndex = 0;
	function slideNext() {
		slideIndex++;
		if (slideIndex >= slider.children.length) {
			slideIndex = 0;
		}
		updateSlider();
	}
	function slidePrevious() {
		slideIndex--;
		if (slideIndex < 0) {
			slideIndex = slider.children.length - 1;
		}
		updateSlider();
	}
	function updateSlider() {
		slider.style.transform = `translateX(-${slideIndex * 100}%)`;
	}

	const nextButton = document.getElementById('next-button');
	const previousButton = document.getElementById('previous-button');
	nextButton.addEventListener('click', slideNext);
	previousButton.addEventListener('click', slidePrevious);
});