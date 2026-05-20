const questions = [
  {
    text: "Findest du, dass die gesetzliche Rente in Deutschland später ausreichen wird, um gut davon leben zu können?",
    type: "single",
    answers: ["Niemals", "Ja", "Nicht wirklich", "Vielleicht", "Ich bin mir unsicher"]
  },
  {
    text: "Sorgst du bereits aktiv für deine Rente vor?",
    type: "single",
    answers: ["Ja", "Nein", "Noch nicht", "Ich habe mich noch nicht damit beschäftigt"]
  },
  {
    text: "Was nutzt du aktuell für deine Altersvorsorge?",
    type: "multiple",
    answers: [
      "ETF-Sparplan",
      "Fondsparplan",
      "Immobilien",
      "Private Rentenversicherung",
      "Betriebliche Altersvorsorge",
      "Riester-Rente",
      "Rürup-Rente",
      "Lebensversicherung",
      "Aktien",
      "Tagesgeld/Festgeld",
      "Kryptowährungen",
      "Noch nichts",
      "Ich bin mir nicht sicher"
    ]
  },
  {
    text: "Würdest du gerne mehr darüber erfahren, wie du sinnvoll für deine Zukunft vorsorgen kannst?",
    type: "single",
    answers: [
      "Ja, sehr gerne",
      "Ja, aber erstmal unverbindlich",
      "Vielleicht irgendwann, aber nicht jetzt",
      "Nein, eher nicht",
      "Ich bin mir unsicher"
    ]
  }
];

let currentQuestion = 0;
let userAnswers = ["", "", "", ""];

function startSurvey() {
  document.getElementById("startPage").classList.add("hidden");
  document.getElementById("surveyPage").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("progressText").innerText = `Frage ${currentQuestion + 1} von 4`;
  document.getElementById("progressFill").style.width = `${((currentQuestion + 1) / 4) * 100}%`;
  document.getElementById("questionText").innerText = question.text;

  const answersBox = document.getElementById("answersBox");
  answersBox.innerHTML = "";

  question.answers.forEach(answer => {
    const div = document.createElement("div");
    div.className = "answer";
    div.innerText = answer;

    div.onclick = () => {
      if (question.type === "single") {
        document.querySelectorAll(".answer").forEach(el => el.classList.remove("selected"));
        div.classList.add("selected");
        userAnswers[currentQuestion] = answer;
      } else {
        div.classList.toggle("selected");

        const selected = [];
        document.querySelectorAll(".answer.selected").forEach(el => selected.push(el.innerText));
        userAnswers[currentQuestion] = selected.join(", ");
      }
    };

    answersBox.appendChild(div);
  });
}

function nextQuestion() {
  if (!userAnswers[currentQuestion]) {
    alert("Bitte wähle zuerst eine Antwort aus.");
    return;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("surveyPage").classList.add("hidden");
    document.getElementById("formPage").classList.remove("hidden");
  }
}

function prepareForm() {
  document.getElementById("answer1").value = userAnswers[0];
  document.getElementById("answer2").value = userAnswers[1];
  document.getElementById("answer3").value = userAnswers[2];
  document.getElementById("answer4").value = userAnswers[3];
  document.getElementById("dateTime").value = new Date().toLocaleString("de-DE");
}