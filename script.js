// GALLERY

const images = document.querySelectorAll(".gallery__image");

images.forEach(img => {
    img.addEventListener("click", function(e) {
        // Get clicked img src path
        let imgSrc = e.target.getAttribute("src");

        // Change src path to march the full size image src
        let newImgSrc = imgSrc.replace("_mini.webp", ".jpeg");
        newImgSrc = newImgSrc.replace("src/mini/", "src/");

        // If zoom element is hidden (not visible)
        if (zoom.classList.contains("hide-zoom")) {
            createNewImg(newImgSrc);
            toggleZoomImg();

            document.body.setAttribute("class", "no-scroll");
            window.scrollTo({ top:0, left:0, behavior: "instant"});
        }

    })
})

// Get zoom element
let zoom = document.getElementById("gallery-zoom-img");

// Toggle zoom container
const toggleZoomImg = () => {
    zoom.classList.toggle("hide-zoom");
    zoom.classList.toggle("show-zoom");
}

// Create new img lement
const createNewImg = (imgSrc) => {
    // Get zoomed img container (parent) element
    let imgParent = document.getElementById("gallery-zoom-img");

    // Create a new img element
    let newImg = document.createElement("img");

    // Add src and id attributes to the new created img element
    newImg.setAttribute("src", imgSrc);
    newImg.setAttribute("id", "zoomed-img");

    // append img element inside its parent
    imgParent.appendChild(newImg);
}

// Close and delate zoomed img
const closeZoomImgButton = document.getElementById("gallery-zoom-img__close-but");

if (closeZoomImgButton) {
    closeZoomImgButton.addEventListener("click", function() {
        let zoomedImg = document.getElementById("zoomed-img");

        if (zoomedImg) {
            zoomedImg.remove();
            document.body.removeAttribute("class", "no-scroll");
        }

        toggleZoomImg();
    });
}


// QUIZ

let question_index = 0;
let question_points = 0;

const questions = [
    {
        question: 'What does HTML stand for?',
        a: 'Hyperlinks and Text Markup Language',
        b: 'Home Tool Markup Language',
        c: 'Hyper Text Markup Language',
        d: 'Hot Tool Make Language',
        answer: 'c'
    },
    {
        question: 'Which HTML tag is used to define an internal style sheet?',
        a: '<style>',
        b: '<script>',
        c: '<head>',
        d: '<css>',
        answer: 'a'
    },
    {
        question: 'Inside which HTML element do we put the JavaScript?',
        a: '<js>',
        b: '<scripting>',
        c: '<script>',
        d: '<javascript>',
        answer: 'c'
    },
    {
        question: 'Who is making the Web standards?',
        a: 'The World Wide Web Consortium',
        b: 'Goolge',
        c: 'Mozilla',
        d: 'Microsoft',
        answer: 'a'
    },
    {
        question: 'How do you write "Hello World" in an alert box?',
        a: 'alertBox("Hello World")',
        b: 'msgBox("Hello World")',
        c: 'alert("Hello World")',
        d: 'msg("Hello World")',
        answer: 'c'
    },
    {
        question: 'Choose the correct HTML element for the largest heading',
        a: '<h1>',
        b: '<head>',
        c: '<h6>',
        d: '<header>',
        answer: 'a'
    },
    {
        question: 'Which CSS propery controls the text size?',
        a: 'text-size',
        b: 'font-size',
        c: 'font-style',
        d: 'text-style',
        answer: 'b'
    },
    {
        question: 'How to write an IF statement in JavaScript?',
        a: 'if i = 5 then',
        b: 'if i = 5',
        c: 'if (i == 5)',
        d: 'if i == 5 then',
        answer: 'c'
    },
    {
        question: 'How do you create a function in JavaScript?',
        a: 'function:myFunction()',
        b: 'function myFunction()',
        c: 'function = myFunction()',
        d: 'f(x) = myFunction',
        answer: 'b'
    },
    {
        question: 'Which property is used to change the background color?',
        a: 'color',
        b: 'bgcolor',
        c: 'background-color',
        d: 'bg-color',
        answer: 'c'
    },
];

// Set total questions
const questionsLength = questions.length;
document.getElementById("total-questions").innerText = questionsLength;

// Set current question number
const setCurrentQuestionIndex = () => {
    currentQuestionIndex = document.getElementById("current-question");
    currentQuestionIndex.innerText = question_index + 1;
};

setCurrentQuestionIndex();

// Set question to the header
const setCurrentQuestion = () => {
    currentQuestion = document.getElementById("quiz-question");
    currentQuestion.innerText = questions[question_index].question;
};

setCurrentQuestion();

// Set answers
const setAnswers = () => {
    let labels = document.querySelectorAll("label[for]");
    let questions_characters = ["a", "b", "c", "d"];

    labels.forEach((label, index) => {
        label.innerText = questions[question_index][questions_characters[index]];
    });
};

setAnswers();

// Next question
const nextQuestion = document.getElementById("quiz-next-question");

if (nextQuestion) {
    nextQuestion.addEventListener("click", function(e) {
        let checkedAnswer = document.querySelector("input[name='quiz']:checked");

        if (checkedAnswer) {
            // If answer is correct
            let userAnswer = checkedAnswer.value;
            let correctAnswer = questions[question_index].answer;

            if (userAnswer == correctAnswer) {
                question_points++;
            }

            // Go to the next question
            if (question_index < questionsLength - 1) {
                question_index++;
                setCurrentQuestionIndex();
                setCurrentQuestion();
                setAnswers();
                checkedAnswer.checked = false;
            } else {
                // Show results
                let results = document.getElementById("quiz-results");
                results.classList.toggle("results-hide");

                // Set score
                document.getElementById("results-total-answers").innerText = question_points;
                document.getElementById("results-total-questions").innerText = questionsLength;

                // Disable button
                e.target.disabled = true;
            }

            // If it is the last question change button text
            if (question_index == questionsLength - 1) {
                nextQuestion.innerText = "Results";
            }
        }
    });
}
