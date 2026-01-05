// ======================
// DATA & CONFIGURATION
// ======================

const themes = {
    safari: {
        name: "Safari Animals",
        icon: "🦁",
        description: "Explore the wild and learn amazing words!",
        words: [
            {
                word: "Lion",
                emoji: "🦁",
                definition: "A large wild cat with a mane that lives in Africa",
                example: "The <strong>lion</strong> roared loudly across the savanna.",
                difficulty: 1
            },
            {
                word: "Elephant",
                emoji: "🐘",
                definition: "The largest land animal with a long trunk and big ears",
                example: "The <strong>elephant</strong> used its trunk to drink water.",
                difficulty: 1
            },
            {
                word: "Giraffe",
                emoji: "🦒",
                definition: "A very tall animal with a long neck and spotted coat",
                example: "The <strong>giraffe</strong> reached the leaves at the top of the tree.",
                difficulty: 1
            },
            {
                word: "Zebra",
                emoji: "🦓",
                definition: "An animal that looks like a horse with black and white stripes",
                example: "The <strong>zebra</strong> ran across the grassland with the herd.",
                difficulty: 1
            },
            {
                word: "Monkey",
                emoji: "🐵",
                definition: "A playful animal with long arms that swings from trees",
                example: "The <strong>monkey</strong> swung from branch to branch in the jungle.",
                difficulty: 1
            },
            {
                word: "Rhinoceros",
                emoji: "🦏",
                definition: "A large gray animal with one or two horns on its nose",
                example: "The <strong>rhinoceros</strong> walked slowly to the waterhole.",
                difficulty: 2
            },
            {
                word: "Hippo",
                emoji: "🦛",
                definition: "A large animal that lives in water and on land in Africa",
                example: "The <strong>hippo</strong> opened its huge mouth to yawn.",
                difficulty: 2
            },
            {
                word: "Cheetah",
                emoji: "🐆",
                definition: "The fastest land animal with spotted fur",
                example: "The <strong>cheetah</strong> chased its prey at incredible speed.",
                difficulty: 2
            }
        ]
    },
    ocean: {
        name: "Ocean Friends",
        icon: "🐠",
        description: "Dive deep and discover sea creatures!",
        words: [
            {
                word: "Dolphin",
                emoji: "🐬",
                definition: "A smart and friendly sea animal that jumps out of water",
                example: "The <strong>dolphin</strong> leaped gracefully through the waves.",
                difficulty: 1
            },
            {
                word: "Whale",
                emoji: "🐋",
                definition: "The largest animal in the ocean",
                example: "The <strong>whale</strong> sang beautiful songs underwater.",
                difficulty: 1
            },
            {
                word: "Octopus",
                emoji: "🐙",
                definition: "A sea creature with eight long arms called tentacles",
                example: "The <strong>octopus</strong> changed colors to hide from danger.",
                difficulty: 2
            },
            {
                word: "Shark",
                emoji: "🦈",
                definition: "A large fish with sharp teeth that swims very fast",
                example: "The <strong>shark</strong> glided silently through the deep water.",
                difficulty: 2
            },
            {
                word: "Turtle",
                emoji: "🐢",
                definition: "A slow-moving animal with a hard shell on its back",
                example: "The sea <strong>turtle</strong> swam gracefully to the surface.",
                difficulty: 1
            }
        ]
    },
    farm: {
        name: "Farm Life",
        icon: "🐄",
        description: "Visit the farm and meet friendly animals!",
        words: [
            {
                word: "Cow",
                emoji: "🐄",
                definition: "A large farm animal that gives us milk",
                example: "The <strong>cow</strong> grazed peacefully in the green field.",
                difficulty: 1
            },
            {
                word: "Pig",
                emoji: "🐷",
                definition: "A pink farm animal that likes to roll in mud",
                example: "The <strong>pig</strong> rolled happily in the muddy puddle.",
                difficulty: 1
            },
            {
                word: "Chicken",
                emoji: "🐔",
                definition: "A farm bird that lays eggs and says 'cluck'",
                example: "The <strong>chicken</strong> pecked at seeds on the ground.",
                difficulty: 1
            },
            {
                word: "Horse",
                emoji: "🐴",
                definition: "A large animal that people can ride",
                example: "The <strong>horse</strong> galloped swiftly across the meadow.",
                difficulty: 1
            },
            {
                word: "Sheep",
                emoji: "🐑",
                definition: "A fluffy farm animal that gives us wool",
                example: "The <strong>sheep</strong> had soft, woolly fleece.",
                difficulty: 1
            }
        ]
    }
};

// ======================
// GAME STATE
// ======================

let gameState = {
    currentTheme: 'safari',
    currentWordIndex: 0,
    wordsLearned: new Set(),
    totalStars: 0,
    badges: [],
    daysStreak: 1,
    gamesPlayed: 0,
    unlockedAnimals: new Set(),
    currentScreen: 'home'
};

// Matching game state
let matchingState = {
    score: 0,
    timeElapsed: 0,
    selectedCards: [],
    matchedPairs: 0,
    timer: null,
    cards: []
};

// Spelling game state
let spellingState = {
    score: 0,
    currentQuestion: 0,
    totalQuestions: 5,
    words: []
};

// Sentence game state
let sentenceState = {
    score: 0,
    currentQuestion: 0,
    totalQuestions: 5,
    currentSentence: [],
    correctAnswers: []
};

// ======================
// INITIALIZATION
// ======================

document.addEventListener('DOMContentLoaded', () => {
    loadGameState();
    updateStats();
    setupDailyTheme();
});

function loadGameState() {
    const saved = localStorage.getItem('wordSafariState');
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState.wordsLearned = new Set(parsed.wordsLearned || []);
        gameState.totalStars = parsed.totalStars || 0;
        gameState.badges = parsed.badges || [];
        gameState.daysStreak = parsed.daysStreak || 1;
        gameState.gamesPlayed = parsed.gamesPlayed || 0;
        gameState.unlockedAnimals = new Set(parsed.unlockedAnimals || []);
    }
}

function saveGameState() {
    const toSave = {
        ...gameState,
        wordsLearned: Array.from(gameState.wordsLearned),
        unlockedAnimals: Array.from(gameState.unlockedAnimals)
    };
    localStorage.setItem('wordSafariState', JSON.stringify(toSave));
}

function setupDailyTheme() {
    // Rotate through themes based on day
    const themeKeys = Object.keys(themes);
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const themeIndex = dayOfYear % themeKeys.length;
    gameState.currentTheme = themeKeys[themeIndex];
    
    const theme = themes[gameState.currentTheme];
    document.getElementById('todayAnimalIcon').textContent = theme.icon;
    document.getElementById('todayTheme').textContent = theme.name;
    document.getElementById('todayDescription').textContent = theme.description;
}

function updateStats() {
    document.getElementById('totalStars').textContent = gameState.totalStars;
    document.getElementById('totalBadges').textContent = gameState.badges.length;
    document.getElementById('wordsLearned').textContent = gameState.wordsLearned.size;
    document.getElementById('daysStreak').textContent = gameState.daysStreak;
    document.getElementById('gamesPlayed').textContent = gameState.gamesPlayed;
}

// ======================
// NAVIGATION
// ======================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    gameState.currentScreen = screenId;
}

function goHome() {
    showScreen('homeScreen');
    updateStats();
}

function goToLearning() {
    showScreen('learningScreen');
}

// ======================
// LEARNING MODE
// ======================

function startAdventure() {
    gameState.currentWordIndex = 0;
    showScreen('learningScreen');
    displayWord();
}

function displayWord() {
    const theme = themes[gameState.currentTheme];
    const word = theme.words[gameState.currentWordIndex];
    
    document.getElementById('wordImage').textContent = word.emoji;
    document.getElementById('currentWord').textContent = word.word;
    document.getElementById('wordDefinition').textContent = word.definition;
    document.getElementById('wordExample').innerHTML = word.example;
    
    // Update progress bar
    const progress = ((gameState.currentWordIndex + 1) / theme.words.length) * 100;
    document.getElementById('learningProgress').style.width = progress + '%';
    
    // Update button visibility
    document.getElementById('prevBtn').style.display = gameState.currentWordIndex > 0 ? 'inline-block' : 'none';
    document.getElementById('nextBtn').style.display = gameState.currentWordIndex < theme.words.length - 1 ? 'inline-block' : 'none';
    document.getElementById('playGamesBtn').style.display = gameState.currentWordIndex === theme.words.length - 1 ? 'inline-block' : 'none';
    
    // Mark word as learned
    gameState.wordsLearned.add(word.word.toLowerCase());
    gameState.unlockedAnimals.add(word.emoji);
    saveGameState();
}

function nextWord() {
    const theme = themes[gameState.currentTheme];
    if (gameState.currentWordIndex < theme.words.length - 1) {
        gameState.currentWordIndex++;
        displayWord();
    }
}

function previousWord() {
    if (gameState.currentWordIndex > 0) {
        gameState.currentWordIndex--;
        displayWord();
    }
}

function speakWord() {
    const theme = themes[gameState.currentTheme];
    const word = theme.words[gameState.currentWordIndex];
    
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word.word);
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        speechSynthesis.speak(utterance);
    }
}

// ======================
// GAMES MENU
// ======================

function showGames() {
    showScreen('gamesScreen');
}

// ======================
// MATCHING GAME
// ======================

function startMatchingGame() {
    showScreen('matchingScreen');
    
    const theme = themes[gameState.currentTheme];
    const words = theme.words.slice(0, 5); // Use first 5 words
    
    // Create card pairs
    matchingState.cards = [];
    words.forEach(word => {
        matchingState.cards.push({ type: 'word', content: word.word, id: word.word });
        matchingState.cards.push({ type: 'definition', content: word.definition, id: word.word });
    });
    
    // Shuffle cards
    matchingState.cards = matchingState.cards.sort(() => Math.random() - 0.5);
    matchingState.score = 0;
    matchingState.timeElapsed = 0;
    matchingState.selectedCards = [];
    matchingState.matchedPairs = 0;
    
    renderMatchingGrid();
    startMatchingTimer();
}

function renderMatchingGrid() {
    const grid = document.getElementById('matchingGrid');
    grid.innerHTML = '';
    
    matchingState.cards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'match-card';
        cardEl.textContent = card.content;
        cardEl.dataset.index = index;
        cardEl.onclick = () => selectMatchCard(index);
        
        if (card.matched) {
            cardEl.classList.add('matched');
        }
        
        grid.appendChild(cardEl);
    });
    
    document.getElementById('matchScore').textContent = matchingState.score;
}

function selectMatchCard(index) {
    const card = matchingState.cards[index];
    
    if (card.matched || matchingState.selectedCards.includes(index)) {
        return;
    }
    
    matchingState.selectedCards.push(index);
    document.querySelectorAll('.match-card')[index].classList.add('selected');
    
    if (matchingState.selectedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [idx1, idx2] = matchingState.selectedCards;
    const card1 = matchingState.cards[idx1];
    const card2 = matchingState.cards[idx2];
    
    if (card1.id === card2.id) {
        // Match!
        card1.matched = true;
        card2.matched = true;
        matchingState.score += 100;
        matchingState.matchedPairs++;
        
        if (matchingState.matchedPairs === 5) {
            endMatchingGame(true);
        }
    }
    
    matchingState.selectedCards = [];
    renderMatchingGrid();
}

function startMatchingTimer() {
    if (matchingState.timer) clearInterval(matchingState.timer);
    
    matchingState.timer = setInterval(() => {
        matchingState.timeElapsed++;
        document.getElementById('matchTime').textContent = matchingState.timeElapsed;
    }, 1000);
}

function endMatchingGame(success) {
    if (matchingState.timer) clearInterval(matchingState.timer);
    
    if (success) {
        const bonus = Math.max(0, 100 - matchingState.timeElapsed);
        const totalScore = matchingState.score + bonus;
        
        gameState.totalStars += Math.floor(totalScore / 10);
        gameState.gamesPlayed++;
        saveGameState();
        
        showCelebration('Excellent Matching!', `You earned ${Math.floor(totalScore / 10)} stars! ⭐`, '🎯');
    }
}

// ======================
// SPELLING GAME
// ======================

function startSpellingGame() {
    showScreen('spellingScreen');
    
    const theme = themes[gameState.currentTheme];
    spellingState.words = theme.words.slice(0, 5).sort(() => Math.random() - 0.5);
    spellingState.score = 0;
    spellingState.currentQuestion = 0;
    
    displaySpellingWord();
}

function displaySpellingWord() {
    const word = spellingState.words[spellingState.currentQuestion];
    
    document.getElementById('spellingImage').textContent = word.emoji;
    document.getElementById('spellingHint').textContent = word.definition;
    document.getElementById('spellingInput').value = '';
    document.getElementById('spellingFeedback').textContent = '';
    document.getElementById('spellingFeedback').className = 'spelling-feedback';
    document.getElementById('spellScore').textContent = spellingState.score;
    document.getElementById('spellProgress').textContent = `${spellingState.currentQuestion + 1}/${spellingState.totalQuestions}`;
}

function speakSpellingWord() {
    const word = spellingState.words[spellingState.currentQuestion];
    
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word.word);
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        speechSynthesis.speak(utterance);
    }
}

function checkSpelling() {
    const word = spellingState.words[spellingState.currentQuestion];
    const input = document.getElementById('spellingInput').value.trim().toLowerCase();
    const feedback = document.getElementById('spellingFeedback');
    
    if (input === word.word.toLowerCase()) {
        feedback.textContent = '✓ Perfect! That\'s correct!';
        feedback.className = 'spelling-feedback correct';
        spellingState.score += 20;
        
        setTimeout(() => {
            spellingState.currentQuestion++;
            if (spellingState.currentQuestion < spellingState.totalQuestions) {
                displaySpellingWord();
            } else {
                endSpellingGame();
            }
        }, 1500);
    } else {
        feedback.textContent = `✗ Not quite! Try again!`;
        feedback.className = 'spelling-feedback incorrect';
    }
}

function endSpellingGame() {
    gameState.totalStars += spellingState.score;
    gameState.gamesPlayed++;
    saveGameState();
    
    showCelebration('Amazing Spelling!', `You earned ${spellingState.score} stars! ⭐`, '✏️');
}

// ======================
// SENTENCE BUILDING GAME
// ======================

function startSentenceGame() {
    showScreen('sentenceScreen');
    
    const theme = themes[gameState.currentTheme];
    sentenceState.words = theme.words.slice(0, 5).sort(() => Math.random() - 0.5);
    sentenceState.score = 0;
    sentenceState.currentQuestion = 0;
    sentenceState.correctAnswers = [
        ['The', 'is', 'very', 'big', '.'],
        ['I', 'saw', 'a', 'at', 'the', 'zoo', '.'],
        ['The', 'is', 'eating', 'grass', '.'],
        ['A', 'can', 'run', 'fast', '.'],
        ['Look', 'at', 'the', '!']
    ];
    
    displaySentenceChallenge();
}

function displaySentenceChallenge() {
    const word = sentenceState.words[sentenceState.currentQuestion];
    
    document.getElementById('targetWord').textContent = word.word;
    document.getElementById('sentenceScore').textContent = sentenceState.score;
    document.getElementById('sentenceProgress').textContent = `${sentenceState.currentQuestion + 1}/${sentenceState.totalQuestions}`;
    document.getElementById('sentenceFeedback').textContent = '';
    document.getElementById('sentenceFeedback').className = 'sentence-feedback';
    
    // Create word bank
    const wordBank = ['The', 'A', 'I', 'is', 'are', 'can', 'see', 'likes', 'runs', 'jumps', 
                      'big', 'small', 'fast', 'slow', 'at', 'in', 'the', word.word, 'zoo', 'park', '.', '!'];
    const shuffled = wordBank.sort(() => Math.random() - 0.5).slice(0, 12);
    
    if (!shuffled.includes(word.word)) {
        shuffled[0] = word.word;
    }
    if (!shuffled.includes('.')) {
        shuffled.push('.');
    }
    
    const bankEl = document.getElementById('wordBank');
    bankEl.innerHTML = '';
    shuffled.forEach(w => {
        const chip = document.createElement('div');
        chip.className = 'word-chip';
        chip.textContent = w;
        chip.onclick = () => addToSentence(w, chip);
        bankEl.appendChild(chip);
    });
    
    sentenceState.currentSentence = [];
    document.getElementById('sentenceWorkspace').innerHTML = '';
}

function addToSentence(word, chipEl) {
    if (chipEl.classList.contains('in-sentence')) return;
    
    sentenceState.currentSentence.push(word);
    chipEl.classList.add('in-sentence');
    
    const workspace = document.getElementById('sentenceWorkspace');
    const wordChip = document.createElement('div');
    wordChip.className = 'word-chip in-sentence';
    wordChip.textContent = word;
    wordChip.onclick = () => removeFromSentence(word, wordChip, chipEl);
    workspace.appendChild(wordChip);
}

function removeFromSentence(word, workspaceChip, bankChip) {
    const index = sentenceState.currentSentence.indexOf(word);
    if (index > -1) {
        sentenceState.currentSentence.splice(index, 1);
    }
    workspaceChip.remove();
    bankChip.classList.remove('in-sentence');
}

function clearSentence() {
    sentenceState.currentSentence = [];
    document.getElementById('sentenceWorkspace').innerHTML = '';
    document.querySelectorAll('.word-chip').forEach(chip => {
        chip.classList.remove('in-sentence');
    });
}

function checkSentence() {
    const targetWord = sentenceState.words[sentenceState.currentQuestion].word;
    const sentence = sentenceState.currentSentence.join(' ');
    const feedback = document.getElementById('sentenceFeedback');
    
    // Check if sentence contains the target word and ends with punctuation
    if (sentenceState.currentSentence.includes(targetWord) && 
        sentenceState.currentSentence.length >= 3 &&
        (sentence.endsWith('.') || sentence.endsWith('!'))) {
        feedback.textContent = '✓ Great sentence: "' + sentence + '"';
        feedback.className = 'sentence-feedback correct';
        sentenceState.score += 25;
        
        setTimeout(() => {
            sentenceState.currentQuestion++;
            if (sentenceState.currentQuestion < sentenceState.totalQuestions) {
                displaySentenceChallenge();
            } else {
                endSentenceGame();
            }
        }, 2000);
    } else {
        feedback.textContent = '✗ Make sure to use "' + targetWord + '" and end with . or !';
        feedback.className = 'sentence-feedback incorrect';
    }
}

function endSentenceGame() {
    gameState.totalStars += sentenceState.score;
    gameState.gamesPlayed++;
    
    // Award badge for completing all games
    if (!gameState.badges.includes('sentence-master')) {
        gameState.badges.push('sentence-master');
    }
    
    saveGameState();
    showCelebration('Wonderful Writing!', `You earned ${sentenceState.score} stars! ⭐`, '📝');
}

// ======================
// ZOO & BADGES
// ======================

function showZoo() {
    showScreen('zooScreen');
    renderZoo();
    renderBadges();
}

function renderZoo() {
    const grid = document.getElementById('zooGrid');
    grid.innerHTML = '';
    
    // Collect all animals from all themes
    const allAnimals = [];
    Object.values(themes).forEach(theme => {
        theme.words.forEach(word => {
            allAnimals.push({ emoji: word.emoji, name: word.word });
        });
    });
    
    allAnimals.forEach(animal => {
        const animalEl = document.createElement('div');
        animalEl.className = 'zoo-animal';
        
        if (gameState.unlockedAnimals.has(animal.emoji)) {
            animalEl.innerHTML = `
                <div class="zoo-animal-icon">${animal.emoji}</div>
                <div class="zoo-animal-name">${animal.name}</div>
            `;
        } else {
            animalEl.classList.add('locked');
            animalEl.innerHTML = `
                <div class="zoo-animal-icon">🔒</div>
                <div class="zoo-animal-name">???</div>
            `;
        }
        
        grid.appendChild(animalEl);
    });
}

function renderBadges() {
    const badgesGrid = document.getElementById('badgesGrid');
    badgesGrid.innerHTML = '';
    
    const allBadges = [
        { id: 'first-word', icon: '🌟', name: 'First Word' },
        { id: 'word-master', icon: '📚', name: 'Word Master' },
        { id: 'spelling-bee', icon: '✏️', name: 'Spelling Bee' },
        { id: 'sentence-master', icon: '📝', name: 'Sentence Pro' },
        { id: 'game-champ', icon: '🎮', name: 'Game Champ' },
        { id: 'star-collector', icon: '⭐', name: 'Star Collector' }
    ];
    
    allBadges.forEach(badge => {
        const badgeEl = document.createElement('div');
        badgeEl.className = 'badge-item';
        
        if (gameState.badges.includes(badge.id) || 
            (badge.id === 'first-word' && gameState.wordsLearned.size > 0) ||
            (badge.id === 'word-master' && gameState.wordsLearned.size >= 10) ||
            (badge.id === 'game-champ' && gameState.gamesPlayed >= 5) ||
            (badge.id === 'star-collector' && gameState.totalStars >= 100)) {
            badgeEl.innerHTML = `
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name}</div>
            `;
        } else {
            badgeEl.classList.add('locked');
            badgeEl.innerHTML = `
                <div class="badge-icon">🔒</div>
                <div class="badge-name">Locked</div>
            `;
        }
        
        badgesGrid.appendChild(badgeEl);
    });
}

// ======================
// CELEBRATION MODAL
// ======================

function showCelebration(title, message, icon) {
    document.getElementById('celebrationTitle').textContent = title;
    document.getElementById('celebrationMessage').textContent = message;
    document.querySelector('.celebration-icon').textContent = icon;
    
    const modal = document.getElementById('celebrationModal');
    modal.classList.add('active');
    
    updateStats();
}

function closeCelebration() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.remove('active');
    showGames();
}

// ======================
// KEYBOARD SHORTCUTS
// ======================

document.addEventListener('keypress', (e) => {
    if (gameState.currentScreen === 'spellingScreen' && e.key === 'Enter') {
        checkSpelling();
    }
});

