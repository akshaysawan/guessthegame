// Game Data structure
const masterLevels = [
    // --- EASY ---
    { emojis: "🍄 🐢 👨🏻‍🔧 🏰", answers: ["mario", "super mario", "super mario bros"], hint: "A plumber's journey.", difficulty: "easy" },
    { emojis: "⛏️ 🟩 🐖 🧟‍♂️", answers: ["minecraft"], hint: "Everything is made of blocks.", difficulty: "easy" },
    { emojis: "🚗 ⚽ 🏎️ 🥅", answers: ["rocket league"], hint: "Vehicular soccer.", difficulty: "easy" },
    { emojis: "🟡 👻 🍒 🏃‍♂️", answers: ["pac-man", "pacman"], hint: "Waka waka waka...", difficulty: "easy" },
    { emojis: "🟦 🟧 🟪 🧱", answers: ["tetris"], hint: "Clearing lines with falling blocks.", difficulty: "easy" },
    { emojis: "🔴 ⚪ 🐭 ⚡", answers: ["pokemon", "pokémon"], hint: "Gotta catch 'em all!", difficulty: "easy" },
    { emojis: "🧑‍🚀 🔪 🤫 🚀", answers: ["among us"], hint: "There is an impostor among us.", difficulty: "easy" },
    { emojis: "🦝 🏝️ 🏕️ 🍎", answers: ["animal crossing", "acnh"], hint: "Paying off debt to a raccoon.", difficulty: "easy" },
    { emojis: "🕷️ 👨 🕸️ 🏙️", answers: ["spider-man", "spiderman", "marvels spider-man"], hint: "Swinging through New York City.", difficulty: "easy" },
    { emojis: "🦇 👨 🤡 🏙️", answers: ["batman arkham", "batman", "arkham knight", "batman arkham city"], hint: "I am vengeance. I am the night.", difficulty: "easy" },

    // --- MEDIUM ---
    { emojis: "🔫 🪄 💣 ⏱️", answers: ["valorant"], hint: "Riot Games' tactical hero shooter.", difficulty: "medium" },
    { emojis: "🤠 🐎 🚂 🔫", answers: ["red dead redemption", "rdr2", "red dead redemption 2"], hint: "Cowboys, outlaws, and a plan in 1899.", difficulty: "medium" },
    { emojis: "💣 🔫 👮 🕵️", answers: ["counter strike", "csgo", "cs2", "counter-strike"], hint: "Terrorists vs Counter-Terrorists.", difficulty: "medium" },
    { emojis: "🦍 🔫 🛡️ 👼", answers: ["overwatch", "overwatch 2", "ow"], hint: "Blizzard's hero shooter.", difficulty: "medium" },
    { emojis: "🏆 🔫 🏃‍♂️ 🛡️", answers: ["apex legends", "apex"], hint: "Respawn's battle royale.", difficulty: "medium" },
    { emojis: "🪄 🏰 🧙‍♂️ 🧹", answers: ["hogwarts legacy", "harry potter"], hint: "Yer a wizard! Set in the 1800s.", difficulty: "medium" },
    { emojis: "🧝‍♂️ 🗡️ 🛡️ 👑", answers: ["zelda", "the legend of zelda", "breath of the wild", "tears of the kingdom"], hint: "A hero in green saving Hyrule.", difficulty: "medium" },
    { emojis: "🚗 🔫 💰 🚁", answers: ["gta", "gta 5", "grand theft auto", "gta v"], hint: "Heists in Los Santos.", difficulty: "medium" },
    { emojis: "🧟‍♂️ 👧 🧔 🎸", answers: ["the last of us", "tlou"], hint: "Joel and Ellie's cross-country journey.", difficulty: "medium" },
    { emojis: "🐉 🗣️ 🏔️ ⚔️", answers: ["skyrim", "the elder scrolls v", "elder scrolls"], hint: "Fus Ro Dah!", difficulty: "medium" },
    { emojis: "🔵 🟠 🔫 🍰", answers: ["portal", "portal 2"], hint: "The cake is a lie.", difficulty: "medium" },

    // --- HARD ---
    { emojis: "👿 🔫 🔴 🤘", answers: ["doom", "doom eternal"], hint: "Rip and tear until it is done.", difficulty: "hard" },
    { emojis: "💍 🧝‍♂️ 🌋 👁️", answers: ["shadow of mordor", "lord of the rings", "lotr", "shadow of war"], hint: "One does not simply walk into Mordor.", difficulty: "hard" },
    { emojis: "🐉 🔮 🐒 💥", answers: ["dragon ball", "dragon ball z", "dbz", "dragon ball fighterz", "kakarot"], hint: "Screaming to power up and gathering 7 orbs.", difficulty: "hard" },
    { emojis: "🐻 🔦 🍕 😨", answers: ["fnaf", "five nights at freddys", "five nights at freddy's"], hint: "Survive five nights as a security guard.", difficulty: "hard" },
    { emojis: "🔥 ⚔️ 💀 🛡️", answers: ["dark souls", "elden ring", "demon souls"], hint: "Prepare to die. A lot.", difficulty: "hard" },
    { emojis: "🏏 🏟️ 🏆 🎮", answers: ["cricket 19", "cricket 24", "cricket 22", "real cricket", "don bradman cricket"], hint: "Pitch, bat, bowl, and field in this sports simulation.", difficulty: "hard" },
    { emojis: "🪲 🗡️ 🗺️ 💀", answers: ["hollow knight"], hint: "Explore Hallownest as a silent insect.", difficulty: "hard" },
    { emojis: "🩸 🎩 🐺 🌙", answers: ["bloodborne"], hint: "A hunter must hunt in Yharnam.", difficulty: "hard" },
    { emojis: "🤖 👱‍♀️ ⚔️ 🏜️", answers: ["nier automata", "nier"], hint: "Glory to mankind.", difficulty: "hard" }
];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function levenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) { matrix[i] = [i]; }
    for (let j = 0; j <= a.length; j++) { matrix[0][j] = j; }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[b.length][a.length];
}

// State variables
let filteredLevels = []; 
let currentDifficulty = "medium";

// NEW: Dynamic algorithm variables
let dynamicState = "easy"; 
let dynamicStreak = 0;     

let currentIndex = 0;
let currentScore = 0;
let playerName = "";
let incorrectGuesses = 0; 
let isWaiting = false; 
let gameHistory = []; 

// DOM Elements
const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const playerNameInput = document.getElementById("player-name");
const difficultySelect = document.getElementById("difficulty-select"); 
const startBtn = document.getElementById("start-btn");
const welcomeBackDiv = document.getElementById("welcome-back");
const emojiDisplay = document.getElementById("emojis");
const guessInput = document.getElementById("guess-input");
const feedbackMsg = document.getElementById("feedback-msg");
const scoreSpan = document.getElementById("score");
const levelSpan = document.getElementById("current-level");
const submitBtn = document.getElementById("submit-btn");
const hintBtn = document.getElementById("hint-btn");
const hintDisplay = document.getElementById("hint-display");
const revealBtn = document.getElementById("reveal-btn");
const nextTimerDisplay = document.getElementById("next-timer");
const countdownNumber = document.getElementById("countdown-number");
const shareBtn = document.getElementById("share-btn"); 
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

// --- INITIALIZATION ---
function loadHighScores() {
    const savedName = localStorage.getItem("emojiGameName");
    if (savedName) {
        playerNameInput.value = savedName; 
        welcomeBackDiv.classList.remove("hidden"); 
        
        document.getElementById("hs-dynamic").textContent = localStorage.getItem("emojiGameHighScore_dynamic") || 0;
        document.getElementById("hs-easy").textContent = localStorage.getItem("emojiGameHighScore_easy") || 0;
        document.getElementById("hs-medium").textContent = localStorage.getItem("emojiGameHighScore_medium") || 0;
        document.getElementById("hs-hard").textContent = localStorage.getItem("emojiGameHighScore_hard") || 0;
    }
}

loadHighScores();

// --- CORE GAME FUNCTIONS ---
function startGame() {
    playerName = playerNameInput.value.trim() || "Player";
    localStorage.setItem("emojiGameName", playerName);
    
    currentDifficulty = difficultySelect.value;
    
    // Setup for Dynamic Mode
    if (currentDifficulty === "dynamic") {
        dynamicState = "easy"; // Always start dynamic on easy
        dynamicStreak = 0;
        filteredLevels = [...masterLevels]; // We load ALL games for dynamic
    } else {
        // Setup for Standard Static Modes
        filteredLevels = masterLevels.filter(game => game.difficulty === currentDifficulty);
        document.getElementById("active-difficulty-display").textContent = currentDifficulty;
    }

    homeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    
    gameHistory = []; 
    shuffleArray(filteredLevels); 
    loadLevel();
}

function loadLevel() {
    if (currentIndex >= filteredLevels.length) {
        showEndScreen();
        return;
    }
    
    // NEW ALGORITHM: Finding the right dynamic level
    if (currentDifficulty === "dynamic") {
        let foundIdx = -1;
        
        // Search through the remaining unseen array for a game matching the current dynamic state
        for (let i = currentIndex; i < filteredLevels.length; i++) {
            if (filteredLevels[i].difficulty === dynamicState) {
                foundIdx = i;
                break;
            }
        }
        
        // If we found one, swap it into the current position!
        if (foundIdx !== -1) {
            [filteredLevels[currentIndex], filteredLevels[foundIdx]] = [filteredLevels[foundIdx], filteredLevels[currentIndex]];
        } else {
            // If we ran out of games for this specific difficulty, just play whatever is next and adapt the UI
            dynamicState = filteredLevels[currentIndex].difficulty;
        }
        
        // Update the UI header so the player knows what difficulty they are facing
        document.getElementById("active-difficulty-display").textContent = `Dynamic -> ${dynamicState}`;
    }

    incorrectGuesses = 0; 
    isWaiting = false; 
    
    hintBtn.classList.add("hidden");
    hintDisplay.classList.add("hidden");
    revealBtn.classList.add("hidden");
    nextTimerDisplay.classList.add("hidden"); 
    
    guessInput.classList.remove("shake");
    
    emojiDisplay.textContent = filteredLevels[currentIndex].emojis;
    guessInput.value = "";
    guessInput.disabled = false; 
    feedbackMsg.textContent = "";
    feedbackMsg.className = "feedback";
    feedbackMsg.style.color = ""; 
    levelSpan.textContent = currentIndex + 1;
    guessInput.focus();
}

function triggerNextLevelTimer() {
    isWaiting = true;
    guessInput.disabled = true; 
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
    if (isWaiting) return; 

    const userGuess = guessInput.value.trim().toLowerCase();
    const correctAnswers = filteredLevels[currentIndex].answers; 

    if (userGuess === "") return;

    let isCorrect = false;
    let wasTypo = false;
    let acceptedAnswer = "";

    for (let i = 0; i < correctAnswers.length; i++) {
        const answer = correctAnswers[i];
        if (userGuess === answer) {
            isCorrect = true;
            break;
        }
        
        const allowedTypos = answer.length <= 5 ? 1 : 2;
        const distance = levenshteinDistance(userGuess, answer);
        
        if (distance <= allowedTypos) {
            isCorrect = true;
            wasTypo = true;
            acceptedAnswer = answer; 
            break;
        }
    }

    if (isCorrect) {
        if (wasTypo) {
            feedbackMsg.textContent = `Close enough! ✅ (Accepted: ${acceptedAnswer.toUpperCase()})`;
        } else {
            feedbackMsg.textContent = "Correct! ✅";
        }
        
        feedbackMsg.className = "feedback correct";
        currentScore++;
        scoreSpan.textContent = currentScore;
        
        // Dynamic Difficulty Update Logic
        if (currentDifficulty === 'dynamic') {
            if (incorrectGuesses === 0) {
                dynamicStreak++;
                if (dynamicStreak >= 2) {
                    // Level up after 2 flawless!
                    if (dynamicState === 'easy') dynamicState = 'medium';
                    else if (dynamicState === 'medium') dynamicState = 'hard';
                    dynamicStreak = 0; 
                }
            } else if (incorrectGuesses === 1) {
                // Streak broken, but no punishment for 1 strike
                dynamicStreak = 0; 
            } else { 
                // Level down if they took 2 or more strikes
                dynamicStreak = 0;
                if (dynamicState === 'hard') dynamicState = 'medium';
                else if (dynamicState === 'medium') dynamicState = 'easy';
            }
        }

        if (incorrectGuesses === 0) {
            gameHistory.push("🟩"); 
        } else {
            gameHistory.push("🟨"); 
        }
        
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
    hintDisplay.textContent = filteredLevels[currentIndex].hint;
    hintDisplay.classList.remove("hidden");
    hintBtn.classList.add("hidden"); 
    guessInput.focus();
}

function revealAnswer() {
    const actualAnswer = filteredLevels[currentIndex].answers[0]; 
    
    feedbackMsg.textContent = `The answer was: ${actualAnswer.toUpperCase()}! (0 Points) ⏭️`;
    feedbackMsg.style.color = "#f39c12"; 
    
    // If they give up in dynamic mode, drop the difficulty
    if (currentDifficulty === 'dynamic') {
        dynamicStreak = 0;
        if (dynamicState === 'hard') dynamicState = 'medium';
        else if (dynamicState === 'medium') dynamicState = 'easy';
    }

    gameHistory.push("🟥"); 
    
    hintBtn.classList.add("hidden");
    revealBtn.classList.add("hidden"); 
    
    triggerNextLevelTimer(); 
}

function shareScore() {
    const difficultyText = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    const grid = gameHistory.join("");
    
    const shareText = `Emoji Guesser - ${difficultyText} Mode\nScore: ${currentScore}/${filteredLevels.length}\n${grid}\n\nPlay here: https://yourusername.github.io/your-repo-name/`;

    navigator.clipboard.writeText(shareText).then(() => {
        const originalText = shareBtn.textContent;
        shareBtn.textContent = "Copied to Clipboard! ✅";
        setTimeout(() => {
            shareBtn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        alert("Failed to copy text. Your browser might block this feature.");
    });
}

function showEndScreen() {
    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");
    
    document.getElementById("display-player-name").textContent = playerName;
    document.getElementById("end-difficulty").textContent = currentDifficulty;
    document.getElementById("final-score").textContent = currentScore;
    document.getElementById("total-levels").textContent = filteredLevels.length;

    const storageKey = `emojiGameHighScore_${currentDifficulty}`;
    const currentHighScore = localStorage.getItem(storageKey) || 0;
    const newHighScoreMsg = document.getElementById("new-highscore-msg");
    
    if (currentScore > currentHighScore) {
        localStorage.setItem(storageKey, currentScore);
        newHighScoreMsg.classList.remove("hidden"); 
    } else {
        newHighScoreMsg.classList.add("hidden");
    }
}

function restartGame() {
    currentIndex = 0;
    currentScore = 0;
    scoreSpan.textContent = currentScore;
    gameHistory = []; 
    
    if (currentDifficulty === "dynamic") {
        dynamicState = "easy";
        dynamicStreak = 0;
    }
    
    shuffleArray(filteredLevels); 
    
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    loadLevel();
}

function goHome() {
    currentIndex = 0;
    currentScore = 0;
    scoreSpan.textContent = currentScore;
    loadHighScores(); 
    
    endScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
}

// --- EVENT LISTENERS ---
startBtn.addEventListener("click", startGame);
submitBtn.addEventListener("click", checkAnswer);
hintBtn.addEventListener("click", showHint);
revealBtn.addEventListener("click", revealAnswer);
shareBtn.addEventListener("click", shareScore); 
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