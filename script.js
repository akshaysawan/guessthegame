// Game Data structure
const levels = [
    { emojis: "🍄 🐢 👨🏻‍🔧 🏰", answers: ["mario", "super mario", "super mario bros"] },
    { emojis: "⛏️ 🟩 🐖 🧟‍♂️", answers: ["minecraft"] },
    { emojis: "🔫 🪄 💣 ⏱️", answers: ["valorant"] },
    { emojis: "🤠 🐎 🚂 🔫", answers: ["red dead redemption", "rdr2", "red dead redemption 2"] },
    { emojis: "🚗 ⚽ 🏎️ 🥅", answers: ["rocket league"] },
    { emojis: "💣 🔫 👮 🕵️", answers: ["counter strike", "csgo", "cs2", "counter-strike"] },
    { emojis: "🦍 🔫 🛡️ 👼", answers: ["overwatch", "overwatch 2", "ow"] },
    { emojis: "🏆 🔫 🏃‍♂️ 🛡️", answers: ["apex legends", "apex"] },
    { emojis: "👿 🔫 🔴 🤘", answers: ["doom", "doom eternal"] },
    { emojis: "🪄 🏰 🧙‍♂️ 🧹", answers: ["hogwarts legacy", "harry potter"] },
    { emojis: "🕷️ 👨 🕸️ 🏙️", answers: ["spider-man", "spiderman", "marvels spider-man"] },
    { emojis: "💍 🧝‍♂️ 🌋 👁️", answers: ["shadow of mordor", "lord of the rings", "lotr", "shadow of war"] },
    { emojis: "🐉 🔮 🐒 💥", answers: ["dragon ball", "dragon ball z", "dbz", "dragon ball fighterz", "kakarot"] },
    { emojis: "🟡 👻 🍒 🏃‍♂️", answers: ["pac-man", "pacman"] },
    { emojis: "🟦 🟧 🟪 🧱", answers: ["tetris"] },
    { emojis: "🔴 ⚪ 🐭 ⚡", answers: ["pokemon", "pokémon"] },
    { emojis: "🧝‍♂️ 🗡️ 🛡️ 👑", answers: ["zelda", "the legend of zelda", "breath of the wild", "tears of the kingdom"] },
    { emojis: "🧑‍🚀 🔪 🤫 🚀", answers: ["among us"] },
    { emojis: "🦝 🏝️ 🏕️ 🍎", answers: ["animal crossing", "acnh"] },
    { emojis: "🐻 🔦 🍕 😨", answers: ["fnaf", "five nights at freddys", "five nights at freddy's"] },
    { emojis: "🚗 🔫 💰 🚁", answers: ["gta", "gta 5", "grand theft auto", "gta v"] },
    { emojis: "🧟‍♂️ 👧 🧔 🎸", answers: ["the last of us", "tlou"] },
    { emojis: "🐉 🗣️ 🏔️ ⚔️", answers: ["skyrim", "the elder scrolls v", "elder scrolls"] },
    { emojis: "🔵 🟠 🔫 🍰", answers: ["portal", "portal 2"] },
    { emojis: "🔥 ⚔️ 💀 🛡️", answers: ["dark souls", "elden ring", "demon souls"] }
];

// Utility function to shuffle array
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
const revealBtn = document.getElementById("reveal-btn");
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
    revealBtn.classList.add("hidden");
    
    emojiDisplay.textContent = levels[currentIndex].emojis;
    guessInput.value = "";
    guessInput.disabled = false;
    feedbackMsg.textContent = "";
    feedbackMsg.className = "feedback";
    feedbackMsg.style.color = ""; 
    levelSpan.textContent = currentIndex + 1;
    guessInput.focus();
}

function checkAnswer() {
    const userGuess = guessInput.value.trim().toLowerCase();
    const correctAnswers = levels[currentIndex].answers;

    if (userGuess === "") return;

    if (correctAnswers.includes(userGuess)) {
        feedbackMsg.textContent = "Correct! ✅";
        feedbackMsg.className = "feedback correct";
        currentScore++;
        scoreSpan.textContent = currentScore;
        
        setTimeout(() => {
            currentIndex++;
            loadLevel();
        }, 1000);
    } else {
        incorrectGuesses++; 
        feedbackMsg.textContent = `Try again! ❌ (${incorrectGuesses} strikes)`;
        feedbackMsg.className = "feedback incorrect";
        
        if (incorrectGuesses >= 3) {
            revealBtn.classList.remove("hidden");
        }

        guessInput.value = "";
        guessInput.focus();
    }
}

function revealAnswer() {
    const actualAnswer = levels[currentIndex].answers[0]; 
    
    feedbackMsg.textContent = `The answer was: ${actualAnswer.toUpperCase()}! ⏭️`;
    feedbackMsg.style.color = "#f39c12"; 
    
    revealBtn.classList.add("hidden"); 
    guessInput.disabled = true; 
    
    setTimeout(() => {
        currentIndex++;
        loadLevel();
    }, 2500); 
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