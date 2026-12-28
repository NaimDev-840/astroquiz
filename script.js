const startButton = document.getElementById("start")

const home = document.getElementById("home")
const quiz = document.getElementById("quiz")

const question = document.getElementById("question")

let questionNumber = 0

const answer0 = document.getElementById("answer0")
const answer1 = document.getElementById("answer1")
const answer2 = document.getElementById("answer2")
const answer3 = document.getElementById("answer3")

const questions = [
    {
        text: "What is the temperature at the core of the sun?",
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
        text: "To how much kilometers does a Astronomical Unit (distance between the earth and the sun) is equal to?",
        answers: ["15,000,000 km", "150,000,000 km", "1,500,000,000 km", "15,000,000,000 km"],
        correct: [1]
    },
    {
        text: "When earth was formed, how hot was its surface?",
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
        text: "How old is our sun?",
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
        text: "In what year did we first land on the Moon",
        answers: ["1959", "1969", "1979", "1989"],
        correct: [1]
    }
];

startButton.addEventListener("click", () => {
    home.hidden = true;
    question.textContent = questions[0].text
    quiz.hidden = false
});

function showQuestion() {
    
}