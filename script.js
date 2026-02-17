// Timer functionality for Timedog
let timerInterval = null;
let timeLeft = 25 * 60; // 25 minutes in seconds
const initialTime = 25 * 60;

function formatTime(seconds) {
	const m = Math.floor(seconds / 60).toString().padStart(2, '0');
	const s = (seconds % 60).toString().padStart(2, '0');
	return `${m}:${s}`;
}

function updateTimerDisplay() {
	const timerEl = document.querySelector('.timer');
	if (timerEl) {
		timerEl.textContent = formatTime(timeLeft);
	}
}

function startTimer() {
	if (timerInterval) return; // Prevent multiple intervals
	timerInterval = setInterval(() => {
		if (timeLeft > 0) {
			timeLeft--;
			updateTimerDisplay();
		} else {
			clearInterval(timerInterval);
			timerInterval = null;
		}
	}, 1000);
}

function pauseTimer() {
	if (timerInterval) {
		clearInterval(timerInterval);
		timerInterval = null;
	}
}

function stopTimer() {
	pauseTimer();
	timeLeft = initialTime;
	updateTimerDisplay();
}

document.addEventListener('DOMContentLoaded', () => {
	updateTimerDisplay();
	const startBtn = document.querySelector('.start-btn');
	const pauseBtn = document.querySelector('.pause-btn');
	const stopBtn = document.querySelector('.stop-btn');
	if (startBtn) {
		startBtn.addEventListener('click', startTimer);
	}
	if (pauseBtn) {
		pauseBtn.addEventListener('click', pauseTimer);
	}
	if (stopBtn) {
		stopBtn.addEventListener('click', stopTimer);
	}
});
