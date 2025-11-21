const startscreen = document.getElementById("startscreen");
const quizscreen = document.getElementById("quizstart");
const resultscreen = document.getElementById("quizresult");
const startbutton = document.getElementById("start");
const questiontext =document.getElementById("question-text");
const answercontainer = document.getElementById("answercontainer");
const currentquestionspan = document.getElementById("currentquestion");
const totalquestionsspan = document.getElementById("totalquestions");
const scorespan = document.getElementById("score");
const finalscorespan = document.getElementById("finalscore");
const maxscorespan = document.getElementById("maxscore");
const resultmessage = document.getElementById("resultmessage");
const restartbutton = document.getElementById("Restart");
const progressbar = document.getElementById("progress");


const quizquestion = [
    {
        question: "What is the capital of france?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
        ],
    },

    {
        question: "Which planet is known as red planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ],
    },

    {
        question: "What is the largest ocean on earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
        ],
    },

    {
        question: "Which of this is NOT a programming language?",
        answers: [
            { text: "Java", correct: false },
            { text: "Python", correct: false },
            { text: "English", correct: true },
            { text: "JavaScript", correct: false },
        ],
    },

    {
        question: "What is the chemical symbol of GOLD?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Ag", correct: false },
            { text: "Au", correct: true },
        ],
    },
]

let currentquestionindex = 0;
let score = 0;
let answerdisabled = false;

totalquestionsspan.textContent = quizquestion.length;
maxscorespan.textContent = quizquestion.length;

startbutton.addEventListener("click",startquiz);
restartbutton.addEventListener("click",restartQuiz);

function startquiz() {
    currentquestionindex = 0;
    scorespan.textContent = 0;

    startscreen.classList.remove("active");
    quizscreen.classList.add("active");

    showquestion()
}

function showquestion() {
    answerdisabled = false;

    const currentquestion = quizquestion[currentquestionindex];

    currentquestionspan.textContent = currentquestionindex + 1;

    const progresspercent = (currentquestionindex / quizquestion.length) * 100;
    progressbar.style.width = progresspercent + "%";

    questiontext.textContent = currentquestion.question;

    answercontainer.innerHTML = "";

    currentquestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click",selectanswer);

        answercontainer.appendChild(button);
    });
}

function selectanswer(event){
    if(answerdisabled) return

    answerdisabled = true

    const selectedbutton = event.target;
    const iscorrect = selectedbutton.dataset.correct === "true"

    Array.from(answercontainer.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        else{
            button.classList.add("incorrect")
        }
    });

    if(iscorrect){
        score++;
        scorespan.textContent = score
    }

    setTimeout(() => {
    currentquestionindex++;

    if(currentquestionindex < quizquestion.length){
        showquestion()
    }
    else{
        showresults()
    }
    },1000)
}

function showresults() {
    quizscreen.classList.remove("active")
    resultscreen.classList.add("active")

    finalscorespan.textContent = score;

    const percentage = (score/quizquestion.length) * 100

    if(percentage === 100){
        resultmessage.textContent = "Perfect! You're a genius!🥳";
    }
    else if(percentage >= 80){
        resultmessage.textContent = "Great job! You know your stuff!🤩";
    }
    else if(percentage >= 60){
        resultmessage.textContent = "Good effort! Keep learning!🤗";
    }
    else if(percentage >= 40){
        resultmessage.textContent = "Not bad! Try again to improve!😊";
    }
    else{
        resultmessage.textContent = "Keep studing! You'll get better!👍🏽";
    }
}

function restartQuiz(){
    resultscreen.classList.remove("active");

    startquiz();
}