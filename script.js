const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("option-container");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

let currentQuestionIndex = 0;
let score = 0;

const quizQuestions = [
    { question: "What is the capital of France?",
         options:
         ["Berlin", "Madrid", "Paris", "Rome"], 
         answer: "Paris" },

    { question: "What is the capital of Telangana?",
         options: ["Vizag", "Hyderabad", "Delhi", "Kerala"],
          answer: "Hyderabad" },

    { question: "Which language runs in a web browser?", 
        options: ["Java", "C", "Python", "JavaScript"], 
        answer: "JavaScript" },

    { question: "HTML stands for?", 
        options: ["Hyper Text Markup Language",
             "High Text Machine Language", 
             "Hyperlinks Text Mark Language",
              "None"],
         answer: "Hyper Text Markup Language" },

    { question: "CSS is used for?", 
        options: ["Logic", "Styling", "Database", "Server"], 
        answer: "Styling" },

    { question: "Which is not a programming language?", 
        options: ["Python", "Java", "HTML", "C++"], 
        answer: "HTML" },

    { question: "Which company developed Java?",
         options: ["Microsoft", "Sun Microsystems",   "Google", "Apple"],
          answer: "Sun Microsystems" },

    { question: "What does JS stand for?", 
        options: ["JavaSource", "JavaScript", "JustScript", "JScript"], 
        answer: "JavaScript" },

    { question: "Which symbol is used for comments in JS?", 
        options: ["//", "##", "<!-- -->", "**"], 
        answer: "//" },

    { question: "Which tag is used for JavaScript?", 
        options: ["<js>", "<javascript>", "<script>", "<code>"], 
        answer: "<script>" }
];

function loadQuestion() {
    feedbackElement.textContent = "";
    nextBtn.style.display = "none";
    optionsContainer.innerHTML = "";

    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => selectAnswer(button, option);
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(button, selectedOption) {
    const correctAnswer = quizQuestions[currentQuestionIndex].answer;
    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        button.classList.add("correct");
        feedbackElement.textContent = "✅ Correct!";
        score++;
    } else {
        button.classList.add("wrong");
        feedbackElement.textContent = "❌ Wrong! Correct answer: " + correctAnswer;

        buttons.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    scoreElement.textContent = "Score: " + score;
    nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
};

function endQuiz() {
    questionElement.textContent = "🎉 Quiz Completed!";
    optionsContainer.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.style.display = "none";
    scoreElement.textContent = `Final Score: ${score} / ${quizQuestions.length}`;
}

loadQuestion();