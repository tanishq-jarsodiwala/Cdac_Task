/* ===============================================
   PLANT PARTS MATCHING GAME - JAVASCRIPT
   Educational drag-and-drop game for learning plant anatomy
   =============================================== */

// ============================================
// GAME STATE VARIABLES
// ============================================
let draggedItem = null;           // Currently dragged element
let correctCount = 0;              // Number of correct matches
const totalParts = 6;              // Total plant parts to match

// ============================================
// DOM ELEMENT REFERENCES
// ============================================
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const scoreDisplay = document.getElementById("scoreDisplay");
const successModal = document.getElementById("successModal");
const playAgainBtn = document.getElementById("playAgainBtn");

const dragItems = document.querySelectorAll(".drag-item");
const dropZones = document.querySelectorAll(".drop-zone");

// ============================================
// START GAME FUNCTIONALITY
// ============================================

/**
 * Handles the start button click
 * Transitions from start screen to game screen
 */
startBtn.addEventListener("click", startGame);

function startGame() {
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    resetGame();
}

// ============================================
// DRAG AND DROP EVENT HANDLERS
// ============================================

/**
 * Setup drag event listeners for all draggable items
 * Each item can be dragged unless it's already been placed correctly
 */
dragItems.forEach(item => {
    // Fired when user starts dragging an item
    item.addEventListener("dragstart", handleDragStart);
    
    // Fired when drag operation ends (whether successful or not)
    item.addEventListener("dragend", handleDragEnd);
});

/**
 * Handles the start of a drag operation
 * Stores reference to the dragged item and adds visual feedback
 */
function handleDragStart(e) {
    // Only allow dragging if item hasn't been used
    if (!this.classList.contains("used")) {
        draggedItem = this;
        
        // Add slight transparency to show item is being dragged
        setTimeout(() => {
            this.style.opacity = "0.5";
        }, 0);
    } else {
        // Prevent dragging used items
        e.preventDefault();
    }
}

/**
 * Handles the end of a drag operation
 * Resets visual feedback
 */
function handleDragEnd() {
    this.style.opacity = "1";
}

// ============================================
// DROP ZONE EVENT HANDLERS
// ============================================

/**
 * Setup drop zone event listeners for all target areas
 */
dropZones.forEach(zone => {
    // Fired continuously while item is dragged over zone
    zone.addEventListener("dragover", handleDragOver);
    
    // Fired when dragged item enters the zone
    zone.addEventListener("dragenter", handleDragEnter);
    
    // Fired when dragged item leaves the zone
    zone.addEventListener("dragleave", handleDragLeave);
    
    // Fired when item is dropped in the zone
    zone.addEventListener("drop", handleDrop);
});

/**
 * Handles drag over event
 * Must prevent default to allow dropping
 */
function handleDragOver(e) {
    e.preventDefault(); // Necessary to allow drop
}

/**
 * Handles when dragged item enters a drop zone
 * Adds visual feedback to show zone is active
 */
function handleDragEnter(e) {
    e.preventDefault();
    
    // Only highlight if zone hasn't been filled yet
    if (!this.classList.contains("correct")) {
        this.classList.add("drag-over");
    }
}

/**
 * Handles when dragged item leaves a drop zone
 * Removes visual feedback
 */
function handleDragLeave() {
    this.classList.remove("drag-over");
}

/**
 * Handles the drop event - main game logic
 * Checks if dropped item matches the target zone
 */
function handleDrop(e) {
    e.preventDefault();
    this.classList.remove("drag-over");
    
    // Ensure we have a dragged item
    if (!draggedItem) return;
    
    // Get the part type of dragged item and accepted type of drop zone
    const draggedPart = draggedItem.getAttribute("data-part");
    const acceptedPart = this.getAttribute("data-accept");
    
    // Check if it's a correct match and zone isn't already filled
    if (draggedPart === acceptedPart && !this.classList.contains("correct")) {
        handleCorrectDrop(this, draggedItem);
    } else if (draggedPart !== acceptedPart) {
        handleIncorrectDrop();
    }
    
    // Clear the dragged item reference
    draggedItem = null;
}

/**
 * Handles a correct drop
 * Updates UI, score, and checks for game completion
 */
function handleCorrectDrop(zone, item) {
    // Clone the image from dragged item
    const img = item.querySelector("img").cloneNode(true);
    
    // Add image to the drop zone
    zone.appendChild(img);
    
    // Mark zone as correctly filled
    zone.classList.add("correct");
    
    // Mark item as used
    item.classList.add("used");
    item.draggable = false;
    
    // Update score
    correctCount++;
    updateScore();
    
    // Play success sound effect (optional - add audio element if desired)
    playSuccessSound();
    
    // Check if all parts have been matched
    if (correctCount === totalParts) {
        setTimeout(showSuccessModal, 500);
    }
}

/**
 * Handles an incorrect drop
 * Provides visual feedback that the drop was wrong
 */
function handleIncorrectDrop() {
    // Add shake animation to the dragged item
    if (draggedItem) {
        draggedItem.style.animation = "shake 0.5s";
        setTimeout(() => {
            draggedItem.style.animation = "";
        }, 500);
    }
}

// ============================================
// SCORE AND UI UPDATES
// ============================================

/**
 * Updates the score display
 */
function updateScore() {
    scoreDisplay.textContent = correctCount;
    
    // Add pulse animation to score
    scoreDisplay.style.animation = "pulse 0.3s";
    setTimeout(() => {
        scoreDisplay.style.animation = "";
    }, 300);
}

// ============================================
// SUCCESS MODAL
// ============================================

/**
 * Shows the success modal when game is completed
 */
function showSuccessModal() {
    successModal.classList.remove("hidden");
}

/**
 * Handles play again button click
 */
playAgainBtn.addEventListener("click", () => {
    successModal.classList.add("hidden");
    resetGame();
});

// ============================================
// GAME RESET FUNCTIONALITY
// ============================================

/**
 * Resets the game to initial state
 */
function resetGame() {
    // Reset score
    correctCount = 0;
    updateScore();
    
    // Clear all drop zones
    dropZones.forEach(zone => {
        zone.classList.remove("correct", "drag-over");
        
        // Remove any dropped images
        const img = zone.querySelector("img");
        if (img) {
            zone.removeChild(img);
        }
    });
    
    // Reset all draggable items
    dragItems.forEach(item => {
        item.classList.remove("used");
        item.draggable = true;
        item.style.opacity = "1";
        item.style.animation = "";
    });
    
    // Clear dragged item reference
    draggedItem = null;
}

// ============================================
// SOUND EFFECTS (Optional Enhancement)
// ============================================

/**
 * Plays a success sound when correct match is made
 * Note: You'll need to add audio files to use this feature
 */
function playSuccessSound() {
    // Uncomment and add audio file to enable sound
    // const audio = new Audio('success.mp3');
    // audio.play().catch(e => console.log('Audio play failed:', e));
}

// ============================================
// KEYBOARD ACCESSIBILITY (Optional Enhancement)
// ============================================

/**
 * Adds keyboard support for accessibility
 * Allows users to play without mouse
 */
document.addEventListener("keydown", (e) => {
    // Press 'R' to reset game
    if (e.key === "r" || e.key === "R") {
        if (!gameScreen.classList.contains("hidden")) {
            resetGame();
        }
    }
    
    // Press 'Enter' to start game from start screen
    if (e.key === "Enter") {
        if (!startScreen.classList.contains("hidden")) {
            startGame();
        }
    }
});

// ============================================
// SHAKE ANIMATION (CSS in JS)
// ============================================

/**
 * Adds shake animation CSS if not already in stylesheet
 */
if (!document.querySelector('style[data-shake]')) {
    const style = document.createElement('style');
    style.setAttribute('data-shake', 'true');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// CONSOLE MESSAGES FOR DEBUGGING
// ============================================

console.log("🌱 Plant Parts Game Initialized");
console.log("📋 Total parts to match:", totalParts);
console.log("🎮 Game ready to play!");

// ============================================
// TOUCH DEVICE SUPPORT (Mobile Enhancement)
// ============================================

/**
 * Detects touch devices and adds appropriate classes
 */
function detectTouchDevice() {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        document.body.classList.add('touch-device');
        console.log("📱 Touch device detected");
    }
}

detectTouchDevice();

// ============================================
// GAME STATISTICS (Optional Enhancement)
// ============================================

let gameStartTime = null;
let gamesPlayed = 0;

/**
 * Tracks game statistics
 */
function trackGameStart() {
    gameStartTime = Date.now();
    gamesPlayed++;
    console.log(`🎮 Game #${gamesPlayed} started`);
}

function trackGameComplete() {
    if (gameStartTime) {
        const timeElapsed = Math.round((Date.now() - gameStartTime) / 1000);
        console.log(`✅ Game completed in ${timeElapsed} seconds`);
    }
}

// Update startGame function to track statistics
const originalStartGame = startGame;
startGame = function() {
    originalStartGame();
    trackGameStart();
};

// Update showSuccessModal to track completion
const originalShowSuccessModal = showSuccessModal;
showSuccessModal = function() {
    trackGameComplete();
    originalShowSuccessModal();
};