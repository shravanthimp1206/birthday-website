document.querySelectorAll('.polaroid').forEach(function (card) {
    card.addEventListener('click', function () {
        card.closest('.polaroid-wrapper').classList.toggle('is-flipped');
    });
});

function createHeart() {
    const container = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
    heart.style.fontSize = (Math.random() * 14 + 12) + 'px';
    container.appendChild(heart);
    setTimeout(function () {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 800);
createHeart();

var quizData = [
    {
        level: "Level 1",
        question: "Where did we first meet?",
        choices: ["College", "School", "Academy"],
        correct: 1
    },
    {
        level: "Level 2",
        question: "When did we meet(date)?",
        choices: ["June 11 2024", "June 12 2024", "June 10 2024"],
        correct: 2
    },
    {
        level: "Level 3",
        question: "How will you make me laugh?",
        choices: ["Using filters", "Dance with glasses", "Taking off shirt"],
        correct: 1
    },
    {
        level: "Level 4",
        question: "What's that you fed me first?",
        choices: ["Chocolate", "Sweet Potato", "Bread"],
        correct: 2
    },
    {
        level: "Level 5",
        question: "How many flowers have you given me?",
        choices: ["3", "4", "6"],
        correct: 1
    }
];

var currentLevel = 0;

var milestonePositions = [
    { left: '26%', top: '3%' },
    { left: '76%', top: '24%' },
    { left: '26%', top: '45%' },
    { left: '76%', top: '66%' },
    { left: '26%', top: '93%' }
];

function renderQuiz() {
    var box = document.getElementById('quizBox');
    box.innerHTML = '';

    var startBtn = document.createElement('button');
    startBtn.className = 'quiz-start-btn';
    startBtn.textContent = 'Start Game 🎮';
    startBtn.addEventListener('click', function () {
        startBtn.style.display = 'none';
        document.getElementById('verticalPathway').style.display = 'block';
        document.getElementById('stone-0').classList.remove('locked');
        document.getElementById('stone-0').classList.add('active');
        updateBearPosition(0);
        showLevel(0);
    });
    box.appendChild(startBtn);

    quizData.forEach(function (q, qIndex) {
        var levelDiv = document.createElement('div');
        levelDiv.className = 'quiz-level';
        levelDiv.id = 'level-' + qIndex;

        var label = document.createElement('p');
        label.className = 'quiz-level-label';
        label.textContent = q.level;
        levelDiv.appendChild(label);

        var qText = document.createElement('p');
        qText.className = 'quiz-question';
        qText.textContent = q.question;
        levelDiv.appendChild(qText);

        var choicesDiv = document.createElement('div');
        choicesDiv.className = 'quiz-choices';

        var feedback = document.createElement('div');
        feedback.className = 'quiz-feedback';
        feedback.id = 'feedback-' + qIndex;

        q.choices.forEach(function (choice, cIndex) {
            var btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.textContent = choice;
            btn.addEventListener('click', function () {
                handleAnswer(qIndex, cIndex, btn);
            });
            choicesDiv.appendChild(btn);
        });

        levelDiv.appendChild(choicesDiv);
        levelDiv.appendChild(feedback);
        box.appendChild(levelDiv);
    });
}

function updateBearPosition(index) {
    var bear = document.getElementById('bearToken');
    var pos = milestonePositions[index];
    bear.style.left = pos.left;
    bear.style.top = pos.top;
}

function showLevel(index) {
    currentLevel = index;
    var level = document.getElementById('level-' + index);
    level.style.display = 'block';
    setTimeout(function () {
        level.classList.add('active');
    }, 10);
    level.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function hideLevelInstant(index) {
    var level = document.getElementById('level-' + index);
    level.classList.remove('active');
    level.style.display = 'none';
}

function fireCelebration() {
    var pinkWave = { particleCount: 200, spread: 120, origin: { y: 0.6 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1'] };
    confetti(pinkWave);

    setTimeout(function () {
        confetti({ particleCount: 150, spread: 80, angle: 60, origin: { x: 0, y: 1 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1', '#DDA0DD'] });
        confetti({ particleCount: 150, spread: 80, angle: 120, origin: { x: 1, y: 1 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1', '#DDA0DD'] });
    }, 300);

    setTimeout(function () {
        confetti({ particleCount: 250, spread: 160, origin: { y: 0.5 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1', '#DDA0DD', '#E6E6FA'] });
    }, 700);

    setTimeout(function () {
        confetti({ particleCount: 180, spread: 100, angle: 60, origin: { x: 0, y: 1 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1'] });
        confetti({ particleCount: 180, spread: 100, angle: 120, origin: { x: 1, y: 1 }, colors: ['#FF69B4', '#FFFFFF', '#FFB6C1', '#DDA0DD'] });
    }, 1200);

    setTimeout(function () {
        confetti({ particleCount: 300, spread: 180, startVelocity: 50, origin: { y: 0.4 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1', '#DDA0DD', '#E6E6FA'] });
    }, 1800);

    setTimeout(function () {
        confetti({ particleCount: 120, spread: 90, angle: 60, origin: { x: 0, y: 1 }, startVelocity: 40, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF'] });
        confetti({ particleCount: 120, spread: 90, angle: 120, origin: { x: 1, y: 1 }, startVelocity: 40, colors: ['#FF69B4', '#FFFFFF', '#FFB6C1'] });
    }, 2500);
}

function handleAnswer(qIndex, cIndex, btn) {
    var feedback = document.getElementById('feedback-' + qIndex);
    var allBtns = btn.parentElement.querySelectorAll('.quiz-btn');

    if (btn.classList.contains('correct') || btn.classList.contains('wrong')) return;

    if (cIndex === quizData[qIndex].correct) {
        var isFinal = (qIndex === quizData.length - 1);

        var kissChar = document.getElementById('kissCharacter');
        kissChar.classList.add('show-kiss');
        setTimeout(function () {
            kissChar.classList.remove('show-kiss');
        }, 3000);

        if (isFinal) {
            fireCelebration();
        } else {
            confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#FFC0CB', '#FF69B4', '#FFFFFF', '#FFB6C1'] });
        }

        btn.classList.add('correct');
        allBtns.forEach(function (b) { b.disabled = true; });
        feedback.textContent = 'Correct! 💕';
        feedback.className = 'quiz-feedback correct';

        var stone = document.getElementById('stone-' + qIndex);
        stone.classList.remove('active');
        stone.classList.add('unlocked');

        if (!isFinal) {
            var nextBtn = document.createElement('button');
            nextBtn.className = 'quiz-next-btn';
            nextBtn.textContent = 'Next Level 👇';
            nextBtn.addEventListener('click', function () {
                hideLevelInstant(qIndex);

                var bear = document.getElementById('bearToken');
                var nextPos = milestonePositions[qIndex + 1];
                bear.style.left = nextPos.left;
                bear.style.top = nextPos.top;

                bear.addEventListener('transitionend', function handler() {
                    bear.removeEventListener('transitionend', handler);

                    var nextStone = document.getElementById('stone-' + (qIndex + 1));
                    nextStone.classList.remove('locked');
                    nextStone.classList.add('active');

                    showLevel(qIndex + 1);
                });
            });
            feedback.appendChild(document.createElement('br'));
            feedback.appendChild(nextBtn);
        } else {
            var completeDiv = document.createElement('div');
            completeDiv.className = 'quiz-complete';
            completeDiv.innerHTML = '<p class="quiz-complete-msg">Quiz Completed! 🎉<br>You know us perfectly! 💖</p>';
            feedback.appendChild(document.createElement('br'));
            feedback.appendChild(completeDiv);
        }
    } else {
        btn.classList.add('wrong');
        feedback.textContent = 'Oops! Try again 🙈';
        feedback.className = 'quiz-feedback wrong';
    }
}

renderQuiz();