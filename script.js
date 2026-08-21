const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },

    {
         question: "Which language is used to style a webpage?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "C++"
        ],
        correct: 1
    },

    {
        question: "Which language is used to make a webpage interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },

    {
        question: "Which tag is used to create a paragraph?",
        answers: [
            "<h1>",
            "<p>",
            "<div>",
            "<img>"
        ],
        correct: 1
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [
            ".",
            "#",
            "*",
            "@"
        ],
        correct: 1
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },

    {
        question: "Which CSS property changes the text color?",
        answers: [
            "background-color",
            "font-style",
            "color",
            "text-color"
        ],
        correct: 2
    },

    {
        question: "What does the push() method do in JavaScript?",
        answers: [
            "Removes the first element",
            "Adds an element to the end of an array",
            "Sorts the array",
            "Deletes the whole array"
        ],
        correct: 1
    },

    {
        question: "Which loop is commonly used when you know how many times you want to repeat a task?",
        answers: [
            "if",
            "switch",
            "for",
            "function"
        ],
        correct: 2
    },

    {
        question: "Which SQL command is used to retrieve data from a table?",
        answers: [
            "INSERT",
            "UPDATE",
            "DELETE",
            "SELECT"
        ],
        correct: 3
    }
];

     function escapeHTML(text) {
    let div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

let currentQuestion = 0;
let score = 0;
let wrongAnswers = [];
let answered = false;


const reviewButton = document.getElementById("review-btn");
const review = document.getElementById("review");
const wrongAnswersElement = document.getElementById("wrong-answers");

const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer");
const nextButton = document.getElementById("next-btn");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-btn");


function showQuestion() {
    answered = false;
    let current = questions[currentQuestion];

    questionElement.textContent = current.question;

    answerButtons.forEach(function(button, index) {

        button.textContent = current.answers[index];

        button.style.background = "white";

        button.disabled = false;

        button.onclick = function() {
            checkAnswer(index);
        };

    });
}



function checkAnswer(selectedAnswer) {
    answered = true;

    let current = questions[currentQuestion];

    answerButtons.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedAnswer === current.correct) {

        score++;

        answerButtons[selectedAnswer].style.background = "#90ee90";}

     else {

        wrongAnswers.push({
            question: current.question,
            yourAnswer: current.answers[selectedAnswer],
            correctAnswer: current.answers[current.correct]
        });

        answerButtons[selectedAnswer].style.background = "#ff9999";

        answerButtons[current.correct].style.background = "#90ee90";
       }
}


startButton.onclick = function() {

    startScreen.classList.add("hide");

    quiz.classList.remove("hide");

    showQuestion();

};


nextButton.onclick = function() {
    if(!answered){
        let current = questions[currentQuestion];
        wrongAnswers.push({
            question:current.question,
            yourAnswer:"No answer",
            correctAnswer:current.answers[current.correct]
        })

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        quiz.classList.add("hide");

        result.classList.remove("hide");


        if (wrongAnswers.length > 0) {

            reviewButton.style.display = "block";

        } else {

            reviewButton.style.display = "none";
        }

        if (score === questions.length) {

            scoreElement.textContent =
                "Excellent! 🎉 You got all questions right! " +
                "Your score is " + score + " / " + questions.length;
                restartButton.style.display="none";

        } else if (score >= 8) {

            scoreElement.textContent =
                "Great job! 👏 Your score is " +
                score + " / " + questions.length;
                restartButton.style.display="block";

        } else if (score >= 5) {

            scoreElement.textContent =
                "Good job! 😊 Keep going! Your score is " +
                score + " / " + questions.length;
                restartButton.style.display="block";
                

        } else if (score >= 3) {

            scoreElement.textContent =
                "Not bad! 💪 Keep practicing! Your score is " +
                score + " / " + questions.length;
                restartButton.style.display="block";


        } else {

            scoreElement.textContent =
                "Keep practicing! 📚 You can do better next time! " +
                "Your score is " + score + " / " + questions.length;
                restartButton.style.display="block";

        }
    }
  };
       reviewButton.onclick = function() {
    result.classList.add("hide");
    review.classList.remove("hide");
    wrongAnswersElement.innerHTML = "";

    for (let i = 0; i < wrongAnswers.length; i++) {
        let item = wrongAnswers[i];
        wrongAnswersElement.innerHTML +=
            "<div class='wrong-question'>" +
                "<h3>" + (i + 1) + ". " + escapeHTML(item.question) + "</h3>" +
                "<p class='your-answer'>❌ Your answer: " +escapeHTML(item.yourAnswer) + "</p>" +
                "<p class='correct-answer'>✅ Correct answer: " + escapeHTML(item.correctAnswer) + "</p>" +
            "</div>";
    }
};



    restartButton.onclick = function(){
    currentQuestion = 0;
    score = 0;
    wrongAnswers = [];
    result.classList.add("hide");
    startScreen.classList.remove("hide");
     restartButton.style.display="block";
    
     function escapeHTML(text) {
    let div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}


};