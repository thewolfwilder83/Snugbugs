const questions = [
    {
        question: "Play with me!",
        answers: [
            { text: "yes O U O", correct: true},
            { text: "no :(", correct: false},
            
        ]
        
    },
    {
        question: "Where did we meet?",
        answers: [
            { text: "CEAT Building", correct: false},
            { text: "Main Library", correct: false},
            { text: "Freedom Park", correct: false},
            { text: "EE Auditorium", correct: true},
        ]
        
    },
    {
        question: "What is one of my favorite things to do with you?",
        answers: [
            { text: "Spicy time", correct: false},
            { text: "Studying", correct: false},
            { text: "Ride home together", correct: true},
            { text: "Eat good food together", correct: false},
        ]
        
    },
    {
        question: "When did we start talking?",
        answers: [
            { text: "September 16", correct: false},
            { text: "July 29", correct: false},
            { text: "July 28", correct: true},
            { text: "August 1", correct: false},
        ]
        
    },
    {
        question: "What do I love most about you",
        answers: [
            { text: "Your Hair", correct: true},
            { text: "Your Voice", correct: true},
            { text: "Your Biceps", correct: true},
            { text: "Your Eyes", correct: true},
        ]
        
    },
    {
        question: "If we could do anything in the world together, what are we doing first?",
        answers: [
            { text: "Travel", correct: false},
            { text: "Hiking", correct: false},
            { text: "Beach trip", correct: false},
            { text: "Staying at home snuggled", correct: true},
        ]
        
    }
];




const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const displayImage1 = document.getElementById("image1");
const displayImage2 = document.getElementById("image2");
const displayImage3 = document.getElementById("image3");
const displayImage4 = document.getElementById("image4");
const displayImage5 = document.getElementById("image5");
const showCoupon = document.getElementById("coupon");
const headerElement = document.getElementById("header");




let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
            score ++;
            
        }
        button.addEventListener("click", selectAnswer);
    })
}




function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        displayImage1.style.display = "block";
        displayImage2.style.display = "block";
        displayImage3.style.display = "block";
        displayImage4.style.display = "block";
        displayImage5.style.display = "block";

    } else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
            
            
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You got ${score} out of ${questions.length}!`;
    headerElement.innerHTML = 'Scroll up for your prize!';
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    showCoupon.style.display = "block";
}



function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
}

nextButton.addEventListener ("click", () => {
    if(currentQuestionIndex < questions.length) {
        handleNextButton();
    }else{
        startQuiz();
    }

})

startQuiz();
