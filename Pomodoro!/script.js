document.addEventListener('DOMContentLoaded', function() {
    const timeDisplay = document.getElementById("time-display");
    const startBtn = document.getElementById("start");
    const pauseBtn = document.getElementById("pause");
    const resetBtn = document.getElementById("reset");
    const alertSound = document.getElementById("alert-sound");

    const circle = document.querySelector(".progress_ring_circle");
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = 0;

    let workduration = 25 * 60;
    let breakduration = 5 * 60;
    let timeLeft = workduration;
    let isRunning = false;
    let timer;
    let isBreak = false;
    let sessions = 0;

    function updateDisplay(){
        const min = Math.floor(timeLeft / 60);
        const sec = timeLeft % 60;
        timeDisplay.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }

    function updateCircle(){
        const total = isBreak ? breakduration : workduration;
        const offset = circumference - (timeLeft / total) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    const sessionCount = document.getElementById("session-count");
    const bgMusic = document.getElementById("bg-music");
    const toggleMusicBtn = document.getElementById("toggle-music");
    let isMusicPlaying = false;

    toggleMusicBtn.addEventListener("click", () => {
        if(isMusicPlaying){
            bgMusic.pause();
        } else {
            bgMusic.play();
        }
        isMusicPlaying = !isMusicPlaying;
    });

    const togglethemeBtn = document.getElementById("toggle-time");

    togglethemeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");
    });

    function startTimer(){
        if(isRunning) return;
        isRunning = true;
        timer = setInterval(() => {
            timeLeft--;
            updateDisplay();
            updateCircle();
            if(timeLeft <= 0){
                clearInterval(timer);
                alertSound.play();
                isRunning = false;
                if(!isBreak){
                    sessions++;
                    sessionCount.textContent = sessions;
                }
                isBreak = !isBreak;
                timeLeft = isBreak ? breakduration : workduration;
                updateDisplay();
                updateCircle();
            }
        }, 1000);
    }

    function pauseTimer(){
        isRunning = false;
        clearInterval(timer);
    }

    function resetTimer(){
        isRunning = false;
        clearInterval(timer);
        isBreak = false;
        timeLeft = workduration;
        updateCircle();
        updateDisplay();
    }

    startBtn.addEventListener("click", startTimer);
    pauseBtn.addEventListener("click", pauseTimer);
    resetBtn.addEventListener("click", resetTimer);

    updateCircle();
    updateDisplay();
});