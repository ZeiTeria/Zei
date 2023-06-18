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

	(document.querySelectorAll('.js-modal-trigger') || []).forEach(($trigger) => {
		const modal = $trigger.dataset.target;
		const index = $trigger.dataset.index;
		const $target = document.getElementById(modal);
		const $box = document.getElementById(index);
		$trigger.addEventListener('click', () => {
			openModal($target);
			openBox($box);
		});
		const $closeButton = $box.querySelector('.delete');
		$closeButton.addEventListener('click', () => {
			closeModal($target);
			closeBox($box);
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
});