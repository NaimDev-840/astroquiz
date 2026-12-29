const startButton = document.getElementById("start")

const home = document.getElementById("home")
const quiz = document.getElementById("quiz")
const back = document.getElementById("back")

const question = document.getElementById("question")
const scoreDisplay = document.getElementById("score")

let current = 0
let score = 0

const answer0 = document.getElementById("answer0")
const answer1 = document.getElementById("answer1")
const answer2 = document.getElementById("answer2")
const answer3 = document.getElementById("answer3")

const questions = [
    {
        text: "What is the temperature at the core of the Sun?",
        answers: ["150,000°C", "1,500,000°C", "15,000,000°C", "150,000,000°C"],
        correct: [2]
    },
    {
        text: "Which planet isn't gazeous?",
        answers: ["Jupiter", "Mercury", "Saturn", "Uranus"],
        correct: [1]
    },
    {
        text: "Which one isn't a natural satellite?",
        answers: ["The Moon", "Titan", "Ceres", "Phobos"],
        correct: [2]
    },
    {
        text: "To how much kilometers does a Astronomical Unit (distance between the Earth and the Sun) is equal to?",
        answers: ["15,000,000 km", "150,000,000 km", "1,500,000,000 km", "15,000,000,000 km"],
        correct: [1]
    },
    {
        text: "When Earth was formed, how hot was its surface?",
        answers: ["800°C", "1,000°C", "1,200°C", "1,400°C"],
        correct: [2]
    },
    {
        text: "In how much time does Earth revolves around the Sun?",
        answers: ["355 days", "356 days and 6 hours", "365 days and 6 hours", "366 days"],
        correct: [2]
    },
    {
        text: "Which planet is named after the Roman Oceans god ?",
        answers: ["Mercury", "Mars", "Uranus", "Neptune"],
        correct: [3]
    },
    {
        text: "How old is our Sun?",
        answers: ["2,600,000,000 years", "3,600,000,000 years", "4,600,000,000 years", "5,600,000,000 years"],
        correct: [2]
    },
    {
        text: "In how much time does the Moon revolves around Earth?",
        answers: ["15 days", "18 days", "25 days", "29 days"],
        correct: [3]
    },
    {
        text: "As of today, Earth rotates in?",
        answers: ["18 hours", "24 hours", "36 hours", "72 hours"],
        correct: [1]
    },
    {
        text: "Which planet isn't telluric?",
        answers: ["Mercury", "Jupiter", "Mars", "Venus"],
        correct: [1]
    },
    {
        text: "In what year did we first land on the Moon?",
        answers: ["1959", "1969", "1979", "1989"],
        correct: [1]
    }
];

startButton.addEventListener("click", () => {
    home.hidden = true;
    quiz.hidden = false;
    back.hidden = false;

    showQuestion()
});

back.addEventListener("click", () => {
    home.hidden = false;
    quiz.hidden = true;
    back.hidden = true;

    current = 0;
    score = 0;

    answer0.hidden = false;
    answer1.hidden = false;
    answer2.hidden = false;
    answer3.hidden = false;
    scoreDisplay.hidden = false;

});

answer0.addEventListener("click", () => checkAnswer(0));
answer1.addEventListener("click", () => checkAnswer(1));
answer2.addEventListener("click", () => checkAnswer(2));
answer3.addEventListener("click", () => checkAnswer(3));

function showQuestion() {
    const q = questions[current];

    question.textContent = q.text;
    answer0.textContent = q.answers[0];
    answer1.textContent = q.answers[1];
    answer2.textContent = q.answers[2];
    answer3.textContent = q.answers[3];
    scoreDisplay.textContent = `Score: ${score}`;
}

function checkAnswer(choice) {
    const q = questions[current];

    if (q.correct.includes(choice)) {
        score ++
    }
    current ++
    if (current < questions.length) {
        showQuestion();
    } else {
        showEnd();
}
}

function showEnd() {
    question.textContent = `Finished! Your score: ${score} / ${questions.length}`;
    answer0.hidden = true;
    answer1.hidden = true;
    answer2.hidden = true;
    answer3.hidden = true;
    scoreDisplay.hidden = true;
}