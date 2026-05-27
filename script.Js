 document.addEventListener("DOMContentLoaded", () => {

    const subjectButtons = document.querySelectorAll(".subjects button");
    const startBtn = document.querySelector(".start-btn");

    let selectedSubject = null;
    

    if (startBtn) {

        subjectButtons.forEach(btn => {
            btn.addEventListener("click", () => {

                selectedSubject = btn.innerText.trim();

                subjectButtons.forEach(b => {
                    b.style.border = "2px solid #333";
                });

                btn.style.border = "2px solid #00bfff";
            });
        });

        startBtn.addEventListener("click", () => {

            if (!selectedSubject) {
                alert("Select a subject first!");
                return;
            }

            localStorage.setItem("subject", selectedSubject);

            window.location.href = "quiz.html";
        });
    }

    const quizData = {
        Maths: [
            {
                question: "Solve: 3x + 5 = 20",
                options: ["x = 3", "x = 5", "x = 10", "x = 15"],
                answer: "x = 5"
            },
            {
                question: "What is the square root of 144?",
                options: ["10", "11", "12", "13"],
                answer: "12"
            },
            {
                question: "Simplify: 2² × 2³",
                options: ["2⁵", "2⁶", "4⁵", "8"],
                answer: "2⁵"
            },
            {
                question: "What is 15% of 200?",
                options: ["20", "25", "30", "35"],
                answer: "30"
            },
            {
                question: "What is 7²?",
                options: ["14", "49", "21", "56"],
                answer: "49"
            },
            {
                question: "The square root of 81 is 9.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "A triangle has 4 sides",
                options: ["True", "False"],
                answer: "False"
            },
            {
                question: "0 is a whole number.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "What is the value of π (approx to 2 decimals)?",
                answer: "3.14"
            },
            {
                question: "What is 9³",
                answer: "729"
            }
        ],

        Physics: [
            {
                question: "What is the SI unit of force?",
                options: ["Joule", "Newton", "Pascal", "Watt"],
                answer: "Newton"
            },
            {
                question: "Which law states F = ma?",
                options: ["1st Law", "2nd Law", "3rd Law", "Hooke's Law"],
                answer: "2nd Law"
            },
            {
                question: "Speed formula is?",
                options: ["distance × time", "distance ÷ time", "mass × acceleration", "force ÷ area"],
                answer: "distance ÷ time"
            },
            {
                question: "Unit of power is?",
                options: ["Watt", "Newton", "Joule", "Volt"],
                answer: "Watt"
            },
            {
                question: "Gravity pulls objects toward?",
                options: ["Moon", "Earth", "Sun", "Space"],
                answer: "Earth"
            },
            {
                question: "Light travels faster than sound.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "A voltmeter measures current.",
                options: ["True", "False"],
                answer: "False"
            },
            {
                question: "Kinetic energy is energy of motion.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "What is unit of current?",
                answer: "Ampere"
            },
            {
                question: "What is speed = distance ÷ ?",
                answer: "time"
            }
        ],

        Chemistry: [
            {
                question: "Symbol of Sodium?",
                options: ["S", "So", "Na", "N"],
                answer: "Na"
            },
            {
                question: "pH of acid?",
                options: ["7", "Above 7", "Below 7", "14"],
                answer: "Below 7"
            },
            {
                question: "Gas humans breathe?",
                options: ["CO2", "Nitrogen", "Oxygen", "Hydrogen"],
                answer: "Oxygen"
            },
            {
                question: "H2O is?",
                options: ["Acid", "Salt", "Water", "Gas"],
                answer: "Water"
            },
            {
                question: "Atom center is called?",
                options: ["Electron", "Nucleus", "Shell", "Proton"],
                answer: "Nucleus"
            },
            {
                question: "Oxygen is needed for respiration.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "Salt is NaCl.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "Solid has no fixed shape.",
                options: ["True", "False"],
                answer: "False"
            },
            {
                question: "What is chemical symbol for Oxygen?",
                answer: "O"
            },
            {
                question: "What gas do plants absorb?",
                answer: "Carbon dioxide"
            }
        ],

        "Integrated Humanities": [
            {
                question: "Capital of Japan?",
                options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
                answer: "Tokyo"
            },
            {
                question: "First US President?",
                options: ["Lincoln", "Washington", "Obama", "Jefferson"],
                answer: "Washington"
            },
            {
                question: "Largest ocean?",
                options: ["Atlantic", "Indian", "Pacific", "Arctic"],
                answer: "Pacific"
            },
            {
                question: "Brazil is in?",
                options: ["Europe", "Africa", "South America", "Asia"],
                answer: "South America"
            },
            {
                question: "Egypt is known for?",
                options: ["Pyramids", "Mountains", "Forests", "Islands"],
                answer: "Pyramids"
            },
            {
                question: "Equator divides Earth into two halves.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "Democracy means rule by people.",
                options: ["True", "False"],
                answer: "True"
            },
            {
                question: "Industrial Revolution started in China.",
                options: ["True", "False"],
                answer: "False"
            },
            {
                question: "Capital of France?",
                answer: "Paris"
            },
            {
                question: "Which continent is Egypt in?",
                answer: "Africa"
            }
        ]
    };

    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    const scoreBox = document.getElementById("score-box");
    const progressBar = document.getElementById("progress");
    const timerBox = document.getElementById("timer-box");
    const subjectTitle = document.getElementById("subject-name");

    let timeLeft = 15;
    let timerInterval;

    let i = 0;
    let score = 0;
    let questions = [];

    function goNextQuestion() {
        clearInterval(timerInterval);

        i++;

        if (i < questions.length) {
            loadQuestion();
        } else {
            localStorage.setItem("score", score);
            localStorage.setItem("total", questions.length);
            window.location.href = "result.html";
        }
    }

    function startTimer() {

        clearInterval(timerInterval);
        timeLeft = 15;

        if (timerBox) {
            timerBox.innerText = `Time: ${timeLeft}`;
        }

        timerInterval = setInterval(() => {

            timeLeft--;

            if (timerBox) {
                timerBox.innerText = `Time: ${timeLeft}`;
            }

            if (timeLeft <= 0) {
                goNextQuestion();
            }

        }, 1000);
    }

    if (questionEl && optionsEl) {

        const subject = localStorage.getItem("subject");
        questions = quizData[subject];

        function loadQuestion() {

            startTimer();

            const q = questions[i];

            questionEl.innerText = q.question;
            optionsEl.innerHTML = "";

            if (subjectTitle) {
                subjectTitle.innerText = subject;
            }

            if (scoreBox) {
                scoreBox.innerText = `Score: ${score} / ${questions.length}`;
            }

            if (progressBar) {
                progressBar.style.width = (i / questions.length) * 100 + "%";
            }

            if (q.options) {

                q.options.forEach(opt => {

                    const btn = document.createElement("button");
                    btn.innerText = opt;

                    btn.onclick = () => {

                        clearInterval(timerInterval);

                        if (opt === q.answer) {

                            score++;

                            btn.style.backgroundColor = "green";

                        } else {

                            btn.style.backgroundColor = "red";

                            const buttons = optionsEl.querySelectorAll("button");

                            buttons.forEach(b => {
                                if (b.innerText === q.answer) {
                                    b.style.backgroundColor = "green";
                                }
                            });
                        }

                        setTimeout(() => {
                            goNextQuestion();
                        }, 1000);
                    };

                    optionsEl.appendChild(btn);
                });

            } else {

                const input = document.createElement("input");
                input.type = "text";
                input.placeholder = "Type your answer";

                const btn = document.createElement("button");
                btn.innerText = "Submit";

                btn.onclick = () => {

                    clearInterval(timerInterval);

                    if (input.value.trim().toLowerCase() === q.answer.toLowerCase()) {

                        score++;

                        btn.style.backgroundColor = "green";

                    } else {

                        btn.style.backgroundColor = "red";
                    }

                    setTimeout(() => {
                        goNextQuestion();
                    }, 1000);
                };

                optionsEl.appendChild(input);
                optionsEl.appendChild(btn);
            }
        }

        loadQuestion();
    }

    const resultEl = document.getElementById("result");

    if (resultEl) {

        const score = localStorage.getItem("score");
        const total = localStorage.getItem("total");
        const subject = localStorage.getItem("subject");

        const percent = Math.round((score / total) * 100);

        let message = "";

        if (percent >= 80) message = "Excellent work!";
        else if (percent >= 50) message = "Good job!";
        else message = "Keep practicing!";

        resultEl.innerText =
`Subject: ${subject}
Score: ${score} / ${total}
Percentage: ${percent}%

${message}`;
    }

});