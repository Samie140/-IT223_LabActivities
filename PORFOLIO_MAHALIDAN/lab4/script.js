const quizQuestions = {
    general: [
        {
            question: "What is the capital city of the Philippines?",
            options: ["Cebu City", "Davao City", "Manila", "Quezon City"],
            correct: 2
        },
        {
            question: "What is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            correct: 3
        },
        {
            question: "How many continents are there in the world?",
            options: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "What planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the national flower of the Philippines?",
            options: ["Rose", "Sunflower", "Sampaguita", "Orchid"],
            correct: 2
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
            correct: 2
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
            correct: 1
        },
        {
            question: "How many days are there in a leap year?",
            options: ["364", "365", "366", "367"],
            correct: 2
        },
        {
            question: "What is the chemical symbol for water?",
            options: ["O2", "CO2", "H2O", "NaCl"],
            correct: 2
        },
        {
            question: "Which country is known as the Land of the Rising Sun?",
            options: ["China", "South Korea", "Japan", "Thailand"],
            correct: 2
        }
    ],
    html: [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language"],
            correct: 0
        },
        {
            question: "Which tag is used to create a hyperlink in HTML?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            correct: 1
        },
        {
            question: "What is the correct HTML element for the largest heading?",
            options: ["<heading>", "<h6>", "<head>", "<h1>"],
            correct: 3
        },
        {
            question: "Which HTML attribute is used to define inline styles?",
            options: ["class", "styles", "style", "font"],
            correct: 2
        },
        {
            question: "What is the correct HTML for creating an unordered list?",
            options: ["<ol>", "<ul>", "<list>", "<dl>"],
            correct: 1
        },
        {
            question: "Which HTML tag is used to display an image?",
            options: ["<picture>", "<image>", "<img>", "<src>"],
            correct: 2
        },
        {
            question: "What does the <br> tag do?",
            options: ["Creates a bold text", "Creates a line break", "Creates a border", "Creates a button"],
            correct: 1
        },
        {
            question: "Which tag is used to create a table row?",
            options: ["<td>", "<th>", "<tr>", "<table>"],
            correct: 2
        },
        {
            question: "What is the correct HTML for inserting a comment?",
            options: ["// comment", "/* comment */", "<!-- comment -->", "' comment"],
            correct: 2
        },
        {
            question: "Which attribute specifies an alternate text for an image?",
            options: ["title", "alt", "src", "name"],
            correct: 1
        }
    ],
    css: [
        {
            question: "What does CSS stand for?",
            options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
            correct: 1
        },
        {
            question: "Which property is used to change the background color?",
            options: ["bgcolor", "color", "background-color", "background"],
            correct: 2
        },
        {
            question: "How do you select an element with id 'demo' in CSS?",
            options: [".demo", "#demo", "demo", "*demo"],
            correct: 1
        },
        {
            question: "How do you select elements with class name 'test' in CSS?",
            options: ["#test", ".test", "test", "*test"],
            correct: 1
        },
        {
            question: "Which property is used to change the font size?",
            options: ["text-size", "font-style", "font-size", "text-style"],
            correct: 2
        },
        {
            question: "How do you make text bold in CSS?",
            options: ["font-weight: bold", "text-style: bold", "font-style: bold", "text-weight: bold"],
            correct: 0
        },
        {
            question: "Which property is used to change the text color?",
            options: ["text-color", "font-color", "color", "fgcolor"],
            correct: 2
        },
        {
            question: "What is the default value of the position property?",
            options: ["relative", "fixed", "absolute", "static"],
            correct: 3
        },
        {
            question: "Which property is used to add space inside an element?",
            options: ["margin", "padding", "spacing", "border"],
            correct: 1
        },
        {
            question: "How do you center a block element horizontally?",
            options: ["text-align: center", "margin: auto", "align: center", "center: true"],
            correct: 1
        }
    ]
};

const categoryNames = {
    general: "General Knowledge",
    html: "HTML",
    css: "CSS"
};

const categoryIcons = {
    general: "fa-globe",
    html: "fa-code",
    css: "fa-palette"
};

let currentCategory = '';
let currentQuestions = [];
let currentQuestion = 0;
let answers = [];
let score = 0;

const categorySelection = document.getElementById('category-selection');
const quizContent = document.getElementById('quiz-content');
const resultContainer = document.getElementById('result-container');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressEl = document.getElementById('progress');
const currentQEl = document.getElementById('currentQ');
const totalQEl = document.getElementById('totalQ');
const categoryBadge = document.getElementById('categoryBadge');
const quizTitle = document.getElementById('quizTitle');
const quizSubtitle = document.getElementById('quizSubtitle');
const scoreEl = document.getElementById('score');
const resultMessageEl = document.getElementById('resultMessage');
const resultIcon = document.getElementById('resultIcon');
const resultTitle = document.getElementById('resultTitle');

function startQuiz(category) {
    currentCategory = category;
    currentQuestions = [...quizQuestions[category]];
    currentQuestion = 0;
    answers = new Array(currentQuestions.length).fill(null);
    score = 0;

    categorySelection.classList.add('hidden');
    quizContent.classList.remove('hidden');
    resultContainer.classList.add('hidden');

    quizTitle.innerHTML = `<i class="fas ${categoryIcons[category]}"></i> ${categoryNames[category]} Quiz`;
    quizSubtitle.textContent = `Test your ${categoryNames[category]} knowledge!`;
    categoryBadge.textContent = categoryNames[category];
    totalQEl.textContent = currentQuestions.length;

    loadQuestion();
}

function loadQuestion() {
    const data = currentQuestions[currentQuestion];
    questionEl.textContent = data.question;

    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    data.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.classList.add('option');
        if (answers[currentQuestion] === index) {
            optionEl.classList.add('selected');
        }

        optionEl.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span class="option-text">${option}</span>
        `;

        optionEl.addEventListener('click', () => selectOption(index));
        optionsEl.appendChild(optionEl);
    });

    updateProgress();
    updateButtons();
}

function selectOption(index) {
    answers[currentQuestion] = index;

    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });

    updateButtons();
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / currentQuestions.length) * 100;
    progressEl.style.width = progress + '%';
    currentQEl.textContent = currentQuestion + 1;
}

function updateButtons() {
    prevBtn.disabled = currentQuestion === 0;

    if (currentQuestion === currentQuestions.length - 1) {
        nextBtn.innerHTML = 'Finish <i class="fas fa-check"></i>';
    } else {
        nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    }

    nextBtn.disabled = answers[currentQuestion] === null;
}

function nextQuestion() {
    if (answers[currentQuestion] === null) return;

    if (currentQuestion < currentQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResults() {
    score = 0;
    for (let i = 0; i < currentQuestions.length; i++) {
        if (answers[i] === currentQuestions[i].correct) {
            score++;
        }
    }

    quizContent.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    const percentage = (score / currentQuestions.length) * 100;
    scoreEl.textContent = `${score}/${currentQuestions.length} (${percentage}%)`;

    let message, icon, title;

    if (percentage === 100) {
        icon = '<i class="fas fa-crown"></i>';
        title = 'Perfect Score!';
        message = `🎉 Amazing! You got a perfect score! You're a ${categoryNames[currentCategory]} master!`;
    } else if (percentage >= 80) {
        icon = '<i class="fas fa-trophy"></i>';
        title = 'Excellent!';
        message = `🌟 Great job! You have excellent knowledge in ${categoryNames[currentCategory]}!`;
    } else if (percentage >= 60) {
        icon = '<i class="fas fa-medal"></i>';
        title = 'Good Job!';
        message = `👍 Good work! You have a solid understanding of ${categoryNames[currentCategory]}. Keep learning!`;
    } else if (percentage >= 40) {
        icon = '<i class="fas fa-book"></i>';
        title = 'Keep Learning!';
        message = `📚 Not bad! Review some ${categoryNames[currentCategory]} concepts and try again!`;
    } else {
        icon = '<i class="fas fa-graduation-cap"></i>';
        title = 'Time to Study!';
        message = `💪 Don't give up! Study more about ${categoryNames[currentCategory]} and come back stronger!`;
    }

    resultIcon.innerHTML = icon;
    resultTitle.textContent = title;
    resultMessageEl.textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    answers = new Array(currentQuestions.length).fill(null);
    score = 0;
    quizContent.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    loadQuestion();
}

function backToCategories() {
    categorySelection.classList.remove('hidden');
    quizContent.classList.add('hidden');
    resultContainer.classList.add('hidden');
}
