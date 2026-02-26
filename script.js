let mathScore = 0;
let animalScore = 0;

const animals = [
  { emoji: "🐱", name: "Kucing" },
  { emoji: "🐶", name: "Anjing" },
  { emoji: "🐘", name: "Gajah" },
  { emoji: "🦁", name: "Singa" },
  { emoji: "🐰", name: "Kelinci" },
  { emoji: "🐻", name: "Beruang" },
  { emoji: "🐼", name: "Panda" },
  { emoji: "🐯", name: "Harimau" },
  { emoji: "🦊", name: "Rubah" },
  { emoji: "🐮", name: "Sapi" },
  { emoji: "🐷", name: "Babi" },
  { emoji: "🐸", name: "Katak" },
  { emoji: "🦒", name: "Jerapah" },
  { emoji: "🐔", name: "Ayam" },
  { emoji: "🦆", name: "Bebek" },
  { emoji: "🐎", name: "Kuda" },
];

// Navigation Functions
function goHome() {
  document.getElementById("home").style.display = "block";
  document.getElementById("mathGame").style.display = "none";
  document.getElementById("animalGame").style.display = "none";
}

function startMathGame() {
  document.getElementById("home").style.display = "none";
  document.getElementById("mathGame").style.display = "block";
  mathScore = 0;
  document.getElementById("mathScore").textContent = mathScore;
  generateMathQuestion();
}

function startAnimalGame() {
  document.getElementById("home").style.display = "none";
  document.getElementById("animalGame").style.display = "block";
  animalScore = 0;
  document.getElementById("animalScore").textContent = animalScore;
  generateAnimalQuestion();
}

// Math Game Functions
function generateMathQuestion() {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const correctAnswer = num1 + num2;

  document.getElementById("mathQuestion").textContent = `${num1} + ${num2} = ?`;
  document.getElementById("mathFeedback").textContent = "";
  document.getElementById("mathFeedback").className = "feedback";

  const answers = [correctAnswer];
  while (answers.length < 4) {
    const wrong = correctAnswer + Math.floor(Math.random() * 10) - 5;
    if (wrong > 0 && wrong <= 20 && !answers.includes(wrong)) {
      answers.push(wrong);
    }
  }

  answers.sort(() => Math.random() - 0.5);

  const answersDiv = document.getElementById("mathAnswers");
  answersDiv.innerHTML = "";

  answers.forEach((answer) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = answer;
    btn.onclick = () => checkMathAnswer(answer, correctAnswer, btn);
    answersDiv.appendChild(btn);
  });
}

function checkMathAnswer(selected, correct, btn) {
  const feedback = document.getElementById("mathFeedback");
  const buttons = document.querySelectorAll("#mathAnswers .answer-btn");

  buttons.forEach((b) => (b.disabled = true));

  if (selected === correct) {
    btn.classList.add("correct");
    feedback.textContent = "🎉 Benar! Hebat sekali!";
    feedback.className = "feedback correct";
    mathScore += 10;
    document.getElementById("mathScore").textContent = mathScore;

    // Confetti effect
    createConfetti("mathConfetti");

    setTimeout(() => {
      buttons.forEach((b) => {
        b.disabled = false;
        b.classList.remove("correct", "wrong");
      });
      generateMathQuestion();
    }, 2000);
  } else {
    btn.classList.add("wrong");
    feedback.textContent = "❌ Coba lagi ya!";
    feedback.className = "feedback wrong";

    setTimeout(() => {
      btn.classList.remove("wrong");
      btn.disabled = true;
      buttons.forEach((b) => {
        if (!b.classList.contains("wrong")) {
          b.disabled = false;
        }
      });
      feedback.textContent = "";
      feedback.className = "feedback";
    }, 1000);
  }
}

// Animal Game Functions
function generateAnimalQuestion() {
  const correctAnimal = animals[Math.floor(Math.random() * animals.length)];
  document.getElementById("animalImage").textContent = correctAnimal.emoji;
  document.getElementById("animalFeedback").textContent = "";
  document.getElementById("animalFeedback").className = "feedback";

  const options = [correctAnimal];
  while (options.length < 4) {
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    if (!options.includes(randomAnimal)) {
      options.push(randomAnimal);
    }
  }

  options.sort(() => Math.random() - 0.5);

  const optionsDiv = document.getElementById("animalOptions");
  optionsDiv.innerHTML = "";

  options.forEach((animal) => {
    const btn = document.createElement("button");
    btn.className = "animal-btn";
    btn.textContent = animal.name;
    btn.onclick = () => checkAnimalAnswer(animal.name, correctAnimal.name, btn);
    optionsDiv.appendChild(btn);
  });
}

function checkAnimalAnswer(selected, correct, btn) {
  const feedback = document.getElementById("animalFeedback");
  const buttons = document.querySelectorAll("#animalOptions .animal-btn");

  buttons.forEach((b) => (b.disabled = true));

  if (selected === correct) {
    btn.style.background = "#51cf66";
    btn.style.borderColor = "#51cf66";
    btn.style.color = "white";
    feedback.textContent = "🎊 Pintar! Jawabanmu benar!";
    feedback.className = "feedback correct";
    animalScore += 10;
    document.getElementById("animalScore").textContent = animalScore;

    // Confetti effect
    createConfetti("animalConfetti");

    setTimeout(() => {
      buttons.forEach((b) => {
        b.disabled = false;
        b.style.background = "";
        b.style.borderColor = "";
        b.style.color = "";
      });
      generateAnimalQuestion();
    }, 2000);
  } else {
    btn.style.background = "#ff6b6b";
    btn.style.borderColor = "#ff6b6b";
    btn.style.color = "white";
    feedback.textContent = "💭 Ups, coba lagi!";
    feedback.className = "feedback wrong";

    setTimeout(() => {
      btn.style.background = "";
      btn.style.borderColor = "";
      btn.style.color = "";
      btn.disabled = true;
      buttons.forEach((b) => {
        if (b !== btn) {
          b.disabled = false;
        }
      });
      feedback.textContent = "";
      feedback.className = "feedback";
    }, 1000);
  }
}

// Confetti Effect
function createConfetti(containerId) {
  const container = document.getElementById(containerId);
  const colors = ["#f5576c", "#4facfe", "#43e97b", "#f093fb", "#ffeaa7", "#fdcb6e"];

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    container.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3500);
  }
}
