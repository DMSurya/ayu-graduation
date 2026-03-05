// Sweet Messages for Ayu (Many messages to make her smile!)
const messages = {
    english: [
        "🎓 Congratulations Ayu! You did it! 🎓",
        "✨ Your future is so bright! ✨",
        "🌸 Keep smiling - it's your superpower! 🌸",
        "⭐ You're even more beautiful when you smile! ⭐",
        "🎉 Class of 2026 - Amazing! 🎉",
        "💫 The world is waiting for you! 💫",
        "🌟 Your journey is just beginning! 🌟",
        "💕 So proud of everything you've achieved! 💕",
        "🌈 Happiness always follows you! 🌈",
        "🎵 Dance through life with that smile! 🎵",
        "🌺 You're going to do wonderful things! 🌺",
        "✨ Today we celebrate YOU! ✨",
        "🌸 Your smile lights up the world! 🌸",
        "🎓 Graduate, dreamer, achiever! 🎓",
        "💝 Always believe in yourself! 💝"
    ],
    
    japanese: [
        "🎓 あゆ、卒業おめでとう！よく頑張ったね！ 🎓",
        "✨ あなたの未来は輝いているよ ✨",
        "🌸 笑顔を忘れずに - それがあなたの魅力 🌸",
        "⭐ 笑顔が一番素敵だよ！ ⭐",
        "🎉 2026年度卒業おめでとう！ 🎉",
        "💫 世界があなたを待っているよ 💫",
        "🌟 これからが本当のスタート 🌟",
        "💕 あなたのことをすごく誇りに思うよ 💕",
        "🌈 幸せはいつもあなたのそばに 🌈",
        "🎵 笑顔で人生を楽しんでね 🎵",
        "🌺 きっと素晴らしいことが待っているよ 🌺",
        "✨ 今日はあなたの特別な日 ✨",
        "🌸 あなたの笑顔が世界を明るくする 🌸",
        "🎓 卒業生、夢追い人、達成者 🎓",
        "💝 いつも自分を信じてね 💝"
    ]
};

// State
let currentPieces = [];
let celebrationActive = false;
let messageIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupDragDrop();
    setupAudio();
    createSakura();
});

// Create Gentle Sakura
function createSakura() {
    const container = document.getElementById('sakuraContainer');
    
    for (let i = 0; i < 20; i++) {
        const petal = document.createElement('div');
        petal.innerHTML = '🌸';
        petal.style.position = 'absolute';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.top = Math.random() * 100 + '%';
        petal.style.fontSize = (15 + Math.random() * 20) + 'px';
        petal.style.opacity = '0.3';
        petal.style.animation = `gentleFall ${10 + Math.random() * 20}s linear infinite`;
        petal.style.animationDelay = Math.random() * 10 + 's';
        petal.style.pointerEvents = 'none';
        container.appendChild(petal);
    }
}

// Add CSS animation for sakura
const style = document.createElement('style');
style.textContent = `
    @keyframes gentleFall {
        0% { transform: translateY(-10vh) rotate(0deg); opacity: 0.3; }
        100% { transform: translateY(110vh) rotate(360deg); opacity: 0.1; }
    }
`;
document.head.appendChild(style);

// Drag and Drop
function setupDragDrop() {
    const pieces = document.querySelectorAll('.piece');
    const dropArea = document.getElementById('dropArea');
    
    pieces.forEach(piece => {
        piece.addEventListener('dragstart', handleDragStart);
        piece.addEventListener('dragend', handleDragEnd);
    });
    
    dropArea.addEventListener('dragover', (e) => e.preventDefault());
    dropArea.addEventListener('drop', handleDrop);
}

function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.value);
    e.target.classList.add('dragging');
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDrop(e) {
    e.preventDefault();
    const value = e.dataTransfer.getData('text/plain');
    
    const piece = document.createElement('div');
    piece.className = 'piece';
    piece.textContent = value;
    piece.setAttribute('draggable', 'false');
    
    document.getElementById('dropArea').appendChild(piece);
    currentPieces.push(value);
    playPop();
}

// Quick Arrange
function quickArrange(type) {
    const dropArea = document.getElementById('dropArea');
    dropArea.innerHTML = '';
    currentPieces = [];
    
    if (type === 'japanese') {
        addPiece('高橋');
        addPiece('あゆ');
    } else {
        addPiece('Ayu');
        addPiece('Takahashi');
    }
    playPop();
}

function addPiece(text) {
    const dropArea = document.getElementById('dropArea');
    const piece = document.createElement('div');
    piece.className = 'piece';
    piece.textContent = text;
    piece.setAttribute('draggable', 'false');
    dropArea.appendChild(piece);
    currentPieces.push(text);
}

// Check Arrangement
function checkArrangement() {
    const pieces = document.getElementById('dropArea').children;
    
    if (pieces.length === 0) {
        alert('Please arrange her name first! 🌸');
        return;
    }
    
    const arrangement = Array.from(pieces).map(p => p.textContent);
    const isValid = validateArrangement(arrangement);
    
    if (isValid) {
        celebrate();
    } else {
        alert('Try again! Use the buttons to arrange correctly 💕');
    }
}

function validateArrangement(arr) {
    if (arr[0] === '高橋' && arr[1] === 'あゆ') return true;
    if (arr[0] === 'Ayu' && arr[1] === 'Takahashi') return true;
    if (arr[0] === 'Takahashi' && arr[1] === 'Ayu') return true;
    return false;
}

// Celebration!
function celebrate() {
    if (celebrationActive) return;
    celebrationActive = true;
    
    document.getElementById('puzzleCard').style.display = 'none';
    document.getElementById('celebrationSection').classList.remove('hidden');
    
    playSuccess();
    playMusic();
    
    startTypingEffect();
    startGentleConfetti();
    updateSakuraCounter();
}

// Typing Effect (Shows many messages)
function startTypingEffect() {
    const typingEl = document.getElementById('typingMessage');
    const englishEl = document.getElementById('englishMsg');
    const japaneseEl = document.getElementById('japaneseMsg');
    
    let msgIndex = 0;
    
    function showNextMessage() {
        if (msgIndex < messages.english.length) {
            // Typing effect
            typingEl.textContent = messages.english[msgIndex];
            
            // Show bilingual messages
            englishEl.textContent = messages.english[msgIndex];
            japaneseEl.textContent = messages.japanese[msgIndex];
            
            msgIndex++;
            setTimeout(showNextMessage, 3500); // Change message every 3.5 seconds
        } else {
            msgIndex = 0;
            showNextMessage();
        }
    }
    
    showNextMessage();
}

// Gentle Confetti
function startGentleConfetti() {
    const container = document.getElementById('confettiContainer');
    
    setInterval(() => {
        if (!celebrationActive) return;
        
        const confetti = document.createElement('div');
        confetti.textContent = ['✨','🌸','🎓','💕','🌟'][Math.floor(Math.random() * 5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-20px';
        confetti.style.fontSize = (20 + Math.random() * 20) + 'px';
        confetti.style.opacity = '0.7';
        confetti.style.animation = `gentleFall ${3 + Math.random() * 3}s linear`;
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }, 300);
}

// Audio Setup
function setupAudio() {
    document.getElementById('popSound').load();
    document.getElementById('successSound').load();
    document.getElementById('bgMusic').load();
}

function playPop() {
    const pop = document.getElementById('popSound');
    pop.currentTime = 0;
    pop.volume = 0.2;
    pop.play().catch(() => {});
}

function playSuccess() {
    const success = document.getElementById('successSound');
    success.currentTime = 0;
    success.volume = 0.3;
    success.play().catch(() => {});
}

function playMusic() {
    const music = document.getElementById('bgMusic');
    music.volume = 0.2; // Very soft volume
    
    // Try to play music
    music.play().catch(() => {
        console.log('Auto-play prevented - will play on first interaction');
        // We'll try again on first click
    });
}

// Make music start on any click if needed
document.addEventListener('click', function playMusicOnClick() {
    if (celebrationActive) {
        const music = document.getElementById('bgMusic');
        if (music.paused) {
            music.play().catch(() => {});
        }
    }
}, { once: false });

// Sakura Counter
function updateSakuraCounter() {
    const counter = document.getElementById('sakuraCount');
    let count = 0;
    setInterval(() => {
        count = (count + 1) % 100;
        counter.textContent = count;
    }, 200);
}