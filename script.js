// Game Data structure 
const levels = [
    { emojis: "🍄 🐢 👨🏻‍🔧 🏰", answers: ["mario", "super mario", "super mario bros"], hint: "A plumber's journey to save a princess." },
    { emojis: "⛏️ 🟩 🐖 🧟‍♂️", answers: ["minecraft"], hint: "Everything is made of blocks, watch out for creepers." },
    { emojis: "🔫 🪄 💣 ⏱️", answers: ["valorant"], hint: "Riot Games' tactical hero shooter." },
    { emojis: "🤠 🐎 🚂 🔫", answers: ["red dead redemption", "rdr2", "red dead redemption 2"], hint: "Cowboys, outlaws, and a plan in 1899." },
    { emojis: "🚗 ⚽ 🏎️ 🥅", answers: ["rocket league"], hint: "Vehicular soccer." },
    { emojis: "💣 🔫 👮 🕵️", answers: ["counter strike", "csgo", "cs2", "counter-strike"], hint: "Terrorists vs Counter-Terrorists." },
    { emojis: "🦍 🔫 🛡️ 👼", answers: ["overwatch", "overwatch 2", "ow"], hint: "Blizzard's hero shooter featuring a gorilla scientist." },
    { emojis: "🏆 🔫 🏃‍♂️ 🛡️", answers: ["apex legends", "apex"], hint: "Respawn's battle royale set in the Titanfall universe." },
    { emojis: "👿 🔫 🔴 🤘", answers: ["doom", "doom eternal"], hint: "Rip and tear until it is done." },
    { emojis: "🪄 🏰 🧙‍♂️ 🧹", answers: ["hogwarts legacy", "harry potter"], hint: "Yer a wizard! Set in the 1800s." },
    { emojis: "🕷️ 👨 🕸️ 🏙️", answers: ["spider-man", "spiderman", "marvels spider-man"], hint: "Swinging through New York City." },
    { emojis: "💍 🧝‍♂️ 🌋 👁️", answers: ["shadow of mordor", "lord of the rings", "lotr", "shadow of war"], hint: "One does not simply walk into Mordor." },
    { emojis: "🐉 🔮 🐒 💥", answers: ["dragon ball", "dragon ball z", "dbz", "dragon ball fighterz", "kakarot"], hint: "Screaming to power up and gathering 7 magical orbs." },
    { emojis: "🟡 👻 🍒 🏃‍♂️", answers: ["pac-man", "pacman"], hint: "Waka waka waka... eating dots and dodging ghosts." },
    { emojis: "🟦 🟧 🟪 🧱", answers: ["tetris"], hint: "Clearing lines with falling blocks." },
    { emojis: "🔴 ⚪ 🐭 ⚡", answers: ["pokemon", "pokémon"], hint: "Gotta catch 'em all!" },
    { emojis: "🧝‍♂️ 🗡️ 🛡️ 👑", answers: ["zelda", "the legend of zelda", "breath of the wild", "tears of the kingdom"], hint: "A hero in green saving the kingdom of Hyrule." },
    { emojis: "🧑‍🚀 🔪 🤫 🚀", answers: ["among us"], hint: "There is an impostor among us." },
    { emojis: "🦝 🏝️ 🏕️ 🍎", answers: ["animal crossing", "acnh"], hint: "Paying off debt to a raccoon in a village of animals." },
    { emojis: "🐻 🔦 🍕 😨", answers: ["fnaf", "five nights at freddys", "five nights at freddy's"], hint: "Survive five nights as a security guard." },
    { emojis: "🚗 🔫 💰 🚁", answers: ["gta", "gta 5", "grand theft auto", "gta v"], hint: "Stealing cars and pulling off heists in Los Santos." },
    { emojis: "🧟‍♂️ 👧 🧔 🎸", answers: ["the last of us", "tlou"], hint: "Joel and Ellie's cross-country journey." },
    { emojis: "🐉 🗣️ 🏔️ ⚔️", answers: ["skyrim", "the elder scrolls v", "elder scrolls"], hint: "Fus Ro Dah! You are the Dragonborn." },
    { emojis: "🔵 🟠 🔫 🍰", answers: ["portal", "portal 2"], hint: "The cake is a lie." },
    { emojis: "🔥 ⚔️ 💀 🛡️", answers: ["dark souls", "elden ring", "demon souls"], hint: "Prepare to die. A lot." }
];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// State variables
let currentIndex = 0;
let currentScore = 0;
let playerName = "";
let incorrectGuesses = 0; 
let isWaiting = false; // NEW: Prevents double-submits during the countdown

// DOM Elements
const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const playerNameInput = document.getElementById("player-name");
const startBtn = document.getElementById("start-btn");
const welcomeBackDiv = document.getElementById("welcome-back");
const highScoreDisplay = document.getElementById("high-score-display");

const emojiDisplay = document.getElementById("emojis");
const guessInput = document.getElementById("guess-input");
const feedbackMsg = document.getElementById("feedback-msg");
const scoreSpan = document.getElementById("score");
const levelSpan = document.getElementById("current-level");
const submitBtn = document.getElementById("submit-btn");

const hintBtn = document.getElementById("hint-btn");
const hintDisplay = document.getElementById("hint-display");
const revealBtn = document.getElementById("reveal-btn");

// NEW: Timer Elements
const nextTimerDisplay = document.getElementById("next-timer");
const countdownNumber = document.getElementById("countdown-number");

const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

// --- INITIALIZATION ---
const savedName = localStorage.getItem("emojiGameName");
const savedScore = localStorage.getItem("emojiGameHighScore");

if (savedName) {
    playerNameInput.value = savedName; 
    welcomeBackDiv.classList.remove("hidden"); 
    highScoreDisplay.textContent = savedScore || 0;
}

// --- CORE GAME FUNCTIONS ---
function startGame() {
    playerName = playerNameInput.value.trim() || "Player";
    localStorage.setItem("emojiGameName", playerName);

    homeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    
    shuffleArray(levels);
    loadLevel();
}

function loadLevel() {
    if (currentIndex >= levels.length) {
        showEndScreen();
        return;
    }
    
    incorrectGuesses = 0; 
    isWaiting = false; 
    
    hintBtn.classList.add("hidden");
    hintDisplay.classList.add("hidden");
    revealBtn.classList.add("hidden");
    nextTimerDisplay.classList.add("hidden"); // Hide the timer
    
    guessInput.classList.remove("shake");
    
    emojiDisplay.textContent = levels[currentIndex].emojis;
    guessInput.value = "";
    guessInput.disabled = false; // Re-enable input
    feedbackMsg.textContent = "";
    feedbackMsg.className = "feedback";
    feedbackMsg.style.color = ""; 
    levelSpan.textContent = currentIndex + 1;
    guessInput.focus();
}

// NEW: The 3-second countdown logic
function triggerNextLevelTimer() {
    isWaiting = true;
    guessInput.disabled = true; // Stop them from typing while waiting
    nextTimerDisplay.classList.remove("hidden");
    
    let timeLeft = 3;
    countdownNumber.textContent = timeLeft;

    const timerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft > 0) {
            countdownNumber.textContent = timeLeft;
        } else {
            clearInterval(timerInterval);
            currentIndex++;
            loadLevel();
        }
    }, 1000);
}

function checkAnswer() {
    if (isWaiting) return; // Prevent checking if we are already counting down

    const userGuess = guessInput.value.trim().toLowerCase();
    const correctAnswers = levels[currentIndex].answers;

    if (userGuess === "") return;

    if (correctAnswers.includes(userGuess)) {
        feedbackMsg.textContent = "Correct! ✅";
        feedbackMsg.className = "feedback correct";
        currentScore++;
        scoreSpan.textContent = currentScore;
        
        // Trigger the 3-second countdown
        triggerNextLevelTimer();
        
    } else {
        incorrectGuesses++; 
        feedbackMsg.textContent = `Try again! ❌ (${incorrectGuesses} strikes)`;
        feedbackMsg.className = "feedback incorrect";
        
        guessInput.classList.remove("shake"); 
        void guessInput.offsetWidth; 
        guessInput.classList.add("shake");
        
        if (incorrectGuesses >= 2 && hintDisplay.classList.contains("hidden")) {
            hintBtn.classList.remove("hidden");
        }

        if (incorrectGuesses >= 3) {
            revealBtn.classList.remove("hidden");
        }

        guessInput.value = "";
        guessInput.focus();
    }
}

function showHint() {
    hintDisplay.textContent = levels[currentIndex].hint;
    hintDisplay.classList.remove("hidden");
    hintBtn.classList.add("hidden"); 
    guessInput.focus();
}

function revealAnswer() {
    const actualAnswer = levels[currentIndex].answers[0]; 
    
    feedbackMsg.textContent = `The answer was: ${actualAnswer.toUpperCase()}! (0 Points) ⏭️`;
    feedbackMsg.style.color = "#f39c12"; 
    
    hintBtn.classList.add("hidden");
    revealBtn.classList.add("hidden"); 
    
    // Trigger the 3-second countdown
    triggerNextLevelTimer(); 
}

function showEndScreen() {
    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");
    
    document.getElementById("display-player-name").textContent = playerName;
    document.getElementById("final-score").textContent = currentScore;
    document.getElementById("total-levels").textContent = levels.length;

    const currentHighScore = localStorage.getItem("emojiGameHighScore") || 0;
    const newHighScoreMsg = document.getElementById("new-highscore-msg");
    
    if (currentScore > currentHighScore) {
        localStorage.setItem("emojiGameHighScore", currentScore);
        newHighScoreMsg.classList.remove("hidden"); 
        highScoreDisplay.textContent = currentScore; 
    } else {
        newHighScoreMsg.classList.add("hidden");
    }
}

function restartGame() {
    currentIndex = 0;
    currentScore = 0;
    scoreSpan.textContent = currentScore;
    shuffleArray(levels);
    
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    loadLevel();
}

function goHome() {
    currentIndex = 0;
    currentScore = 0;
    scoreSpan.textContent = currentScore;
    
    endScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
}

// --- EVENT LISTENERS ---
startBtn.addEventListener("click", startGame);
submitBtn.addEventListener("click", checkAnswer);
hintBtn.addEventListener("click", showHint);
revealBtn.addEventListener("click", revealAnswer);
restartBtn.addEventListener("click", restartGame);
homeBtn.addEventListener("click", goHome);

playerNameInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        startGame();
    }
});

guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkAnswer();
    }
});