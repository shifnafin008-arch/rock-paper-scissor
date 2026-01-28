// ===== GAME STATE =====
const gameState = {
    playerScore: 0,
    computerScore: 0,
    choices: ['rock', 'paper', 'scissors'],
    emojis: {
        rock: '🪨',
        paper: '📄',
        scissors: '✂️'
    }
};

// ===== DOM ELEMENTS =====
const elements = {
    playerScoreEl: document.getElementById('playerScore'),
    computerScoreEl: document.getElementById('computerScore'),
    playerChoiceDisplay: document.getElementById('playerChoiceDisplay'),
    computerChoiceDisplay: document.getElementById('computerChoiceDisplay'),
    resultMessage: document.getElementById('resultMessage'),
    choiceBtns: document.querySelectorAll('.choice-btn'),
    resetBtn: document.getElementById('resetBtn'),
    particlesContainer: document.getElementById('particles')
};

// ===== GAME LOGIC =====

/**
 * Determines the winner of the round
 * @param {string} playerChoice - Player's choice
 * @param {string} computerChoice - Computer's choice
 * @returns {string} - 'win', 'lose', or 'tie'
 */
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }
    
    const winConditions = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper'
    };
    
    return winConditions[playerChoice] === computerChoice ? 'win' : 'lose';
}

/**
 * Generates a random computer choice
 * @returns {string} - Computer's choice
 */
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * gameState.choices.length);
    return gameState.choices[randomIndex];
}

/**
 * Updates the score display with animation
 * @param {string} result - Game result ('win' or 'lose')
 */
function updateScore(result) {
    if (result === 'win') {
        gameState.playerScore++;
        elements.playerScoreEl.textContent = gameState.playerScore;
        elements.playerScoreEl.classList.add('score-update');
        setTimeout(() => elements.playerScoreEl.classList.remove('score-update'), 500);
    } else if (result === 'lose') {
        gameState.computerScore++;
        elements.computerScoreEl.textContent = gameState.computerScore;
        elements.computerScoreEl.classList.add('score-update');
        setTimeout(() => elements.computerScoreEl.classList.remove('score-update'), 500);
    }
}

/**
 * Updates the result message with appropriate styling
 * @param {string} result - Game result
 */
function updateResultMessage(result) {
    const messages = {
        win: '🎉 You Win! Amazing!',
        lose: '😢 You Lose! Try Again!',
        tie: '🤝 It\'s a Tie! Go Again!'
    };
    
    elements.resultMessage.textContent = messages[result];
    elements.resultMessage.className = `result-message ${result}`;
}

/**
 * Updates the choice displays with animation
 * @param {string} playerChoice - Player's choice
 * @param {string} computerChoice - Computer's choice
 */
function updateChoiceDisplays(playerChoice, computerChoice) {
    // Add shake animation
    elements.playerChoiceDisplay.classList.add('shake');
    elements.computerChoiceDisplay.classList.add('shake');
    
    // Simulate thinking animation
    let counter = 0;
    const thinkingInterval = setInterval(() => {
        const randomChoice = gameState.choices[Math.floor(Math.random() * 3)];
        elements.computerChoiceDisplay.textContent = gameState.emojis[randomChoice];
        counter++;
        
        if (counter >= 6) {
            clearInterval(thinkingInterval);
            elements.playerChoiceDisplay.textContent = gameState.emojis[playerChoice];
            elements.computerChoiceDisplay.textContent = gameState.emojis[computerChoice];
            
            setTimeout(() => {
                elements.playerChoiceDisplay.classList.remove('shake');
                elements.computerChoiceDisplay.classList.remove('shake');
            }, 500);
        }
    }, 100);
}

/**
 * Creates celebratory particle effects
 */
function createParticles() {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        elements.particlesContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), 4000);
    }
}

/**
 * Main game play function
 * @param {string} playerChoice - Player's selected choice
 */
function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    
    // Update displays with animation
    updateChoiceDisplays(playerChoice, computerChoice);
    
    // Determine winner after animation completes
    setTimeout(() => {
        const result = determineWinner(playerChoice, computerChoice);
        updateResultMessage(result);
        updateScore(result);
        
        // Create particles on win
        if (result === 'win') {
            createParticles();
        }
    }, 700);
}

/**
 * Resets the game to initial state
 */
function resetGame() {
    gameState.playerScore = 0;
    gameState.computerScore = 0;
    
    elements.playerScoreEl.textContent = '0';
    elements.computerScoreEl.textContent = '0';
    elements.playerChoiceDisplay.textContent = '❓';
    elements.computerChoiceDisplay.textContent = '❓';
    elements.resultMessage.textContent = 'Choose your weapon!';
    elements.resultMessage.className = 'result-message';
    
    // Add rotation animation to reset button icon
    const resetIcon = elements.resetBtn.querySelector('.reset-icon');
    resetIcon.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        resetIcon.style.transform = 'rotate(0deg)';
    }, 300);
}

// ===== EVENT LISTENERS =====

// Choice button click handlers
elements.choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.dataset.choice;
        playGame(choice);
    });
});

// Reset button click handler
elements.resetBtn.addEventListener('click', resetGame);

// Keyboard support
document.addEventListener('keydown', (e) => {
    const keyMap = {
        'r': 'rock',
        'p': 'paper',
        's': 'scissors'
    };
    
    const choice = keyMap[e.key.toLowerCase()];
    if (choice) {
        playGame(choice);
    }
    
    if (e.key === 'Escape') {
        resetGame();
    }
});

// ===== INITIALIZATION =====

// Create initial background particles
function initBackgroundParticles() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 3 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            elements.particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 6000);
        }, i * 200);
    }
}

// Initialize on load
window.addEventListener('load', () => {
    initBackgroundParticles();
    
    // Continuously create background particles
    setInterval(initBackgroundParticles, 6000);
});

console.log('🎮 Rock Paper Scissors Game Loaded!');
console.log('💡 Tip: Use keyboard shortcuts - R (Rock), P (Paper), S (Scissors), ESC (Reset)');
