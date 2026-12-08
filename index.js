const questions = [
    {
        question: "Which language is used to create the structure of a website?",
        options: ["Python", "HTML", "C", "Java"],
        answer: 1
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which of the following is an operating system?",
        options: ["HTML", "Windows", "CSS", "JavaScript"],
        answer: 1
    },
    {
        question: "What is the full form of RAM?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Machine",
            "Random Application Memory"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: 0
    },
    {
        question: "Which device is used to print documents?",
        options: ["Monitor", "Keyboard", "Printer", "Mouse"],
        answer: 2
    },
    {
        question: "Which number system uses only 0 and 1?",
        options: ["Decimal", "Binary", "Octal", "Hexadecimal"],
        answer: 1
    },
    {
        question: "Which company developed Windows?",
        options: ["Apple", "Google", "Microsoft", "Samsung"],
        answer: 2
    },
    {
        question: "What does URL stand for?",
        options: [
            "Uniform Resource Locator",
            "Universal Record Link",
            "United Resource Language",
            "Uniform Reading Link"
        ],
        answer: 0
    },
    {
        question: "Which language is mainly used for styling web pages?",
        options: ["HTML", "CSS", "C++", "SQL"],
        answer: 1
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeLeft = 300;
let timerInterval;
let student = "";

function startQuiz() {

    student = document.getElementById("studentName").value.trim();

    if (!student) {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    document.getElementById("studentDisplay").innerText =
        "Good luck, " + student + "!";

    showQuestion();

    timerInterval = setInterval(updateTimer, 1000);
}

function showQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerText =
        "QUESTION " + String(currentQuestion + 1).padStart(2, "0") +
        " / " + questions.length;

    let progress = ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progressFill").style.width =
        progress + "%";

    document.getElementById("progressPercent").innerText =
        Math.round(progress) + "% COMPLETED";

    document.getElementById("question").innerText = q.question;

    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {

        const label = document.createElement("label");
        label.className = "option";

        if (userAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.checked = userAnswers[currentQuestion] === index;

        const span = document.createElement("span");
        span.textContent = option;

        radio.addEventListener("change", () => {
            userAnswers[currentQuestion] = index;
            showQuestion();
        });

        label.append(radio, span);
        optionsContainer.appendChild(label);
    });

    document.getElementById("previousBtn").disabled =
        currentQuestion === 0;

    document.getElementById("nextBtn").classList.toggle(
        "hidden", currentQuestion === questions.length - 1
    );

    document.getElementById("submitBtn").classList.toggle(
        "hidden", currentQuestion !== questions.length - 1
    );
}

function nextQuestion() {

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function previousQuestion() {

    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        "◷ " + String(minutes).padStart(2, "0") +
        ":" + String(seconds).padStart(2, "0");

    if (timeLeft <= 0) {
        submitQuiz();
        return;
    }

    timeLeft--;
}

function submitQuiz() {

    clearInterval(timerInterval);

    let correct = 0;

    questions.forEach((q, index) => {
        if (userAnswers[index] === q.answer) {
            correct++;
        }
    });

    let wrong = questions.length - correct;
    let percentage = (correct / questions.length) * 100;

    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("resultName").innerText =
        "Well done, " + student + "!";

    document.getElementById("score").innerText =
        correct + "/" + questions.length;

    document.getElementById("percentage").innerText =
        percentage.toFixed(0) + "%";

    document.getElementById("correctCount").innerText = correct;
    document.getElementById("wrongCount").innerText = wrong;

    let reviewHTML = "<h3>Answer Review</h3>";

    questions.forEach((q, index) => {

        let isCorrect = userAnswers[index] === q.answer;

        let selectedAnswer = userAnswers[index] === null
            ? "Not Answered"
            : q.options[userAnswers[index]];

        reviewHTML += `
            <div class="review-item">
                <strong>Q${index + 1}. ${q.question}</strong><br>
                Your answer: ${selectedAnswer}<br>
                Correct answer: ${q.options[q.answer]}<br>
                <span class="${isCorrect ? 'correct-text' : 'wrong-text'}">
                    ${isCorrect ? '✓ Correct' : '✕ Incorrect'}
                </span>
            </div>
        `;
    });

    document.getElementById("review").innerHTML = reviewHTML;
}