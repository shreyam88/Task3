const questions = [
  { 
    question: "What does CSS stand for?", 
    options: ["Cascading Style Sheets", "Creative Style System", "Computer Styled Sections"], 
    answer: "Cascading Style Sheets" 
  },
  { 
    question: "Which language is used for web apps?", 
    options: ["Python", "JavaScript", "C++"], 
    answer: "JavaScript" 
  },
  { 
    question: "Which company developed JavaScript?", 
    options: ["Netscape", "Microsoft", "Google"], 
    answer: "Netscape" 
  }
];

let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  questionEl.textContent = questions[current].question;
  optionsEl.innerHTML = "";
  answered = false;

  questions[current].options.forEach(opt => {
    const btn = document.createElement("div");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(btn, opt);
    optionsEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
}

function checkAnswer(selectedBtn, selected) {
  if (answered) return; 
  answered = true;

  const options = document.querySelectorAll(".option");
  options.forEach(btn => {
    if (btn.textContent === questions[current].answer) {
      btn.classList.add("correct");
    } else if (btn === selectedBtn) {
      btn.classList.add("wrong");
    }
  });

  if (selected === questions[current].answer) score++;
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    resultEl.textContent = `🎉 Your Final Score: ${score}/${questions.length}`;
    optionsEl.innerHTML = "";
    questionEl.textContent = "Quiz Completed!";
    nextBtn.style.display = "none";
  }
});

loadQuestion();
