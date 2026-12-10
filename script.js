
// ======================================
// IA NA PRÁTICA 3.0
// MENU
// ======================================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

document.querySelectorAll("#menu a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});


// ======================================
// COPIAR PROMPT
// ======================================

const copyButton = document.getElementById("copyPrompt");
const copyMessage = document.getElementById("copyMessage");

copyButton.addEventListener("click", async () => {
  const prompt = document.querySelector(".prompt-example").textContent.trim();

  try {
    await navigator.clipboard.writeText(prompt);
    copyMessage.textContent = "Prompt copiado com sucesso!";
    copyButton.textContent = "Copiado!";
  } catch (error) {
    copyMessage.textContent = "Não foi possível copiar automaticamente.";
  }

  setTimeout(() => {
    copyMessage.textContent = "";
    copyButton.textContent = "Copiar exemplo";
  }, 2500);
});


// ======================================
// QUIZ
// ======================================

const questions = [
  {
    question: "O que significa a sigla IA?",
    answers: [
      "Internet Avançada",
      "Inteligência Artificial",
      "Informação Automática",
      "Interface Aplicada"
    ],
    correct: 1,
    explanation: "IA significa Inteligência Artificial."
  },
  {
    question: "O que é Machine Learning?",
    answers: [
      "Um tipo de computador",
      "Uma rede social",
      "Aprendizado de máquina",
      "Um sistema operacional"
    ],
    correct: 2,
    explanation: "Machine Learning permite que sistemas aprendam padrões a partir de dados."
  },
  {
    question: "Qual é uma aplicação da inteligência artificial?",
    answers: [
      "Recomendar filmes",
      "Fabricar papel manualmente",
      "Lavar roupas sem máquina",
      "Construir prédios sozinho"
    ],
    correct: 0,
    explanation: "Sistemas de recomendação podem utilizar inteligência artificial."
  },
  {
    question: "O que é um prompt?",
    answers: [
      "Um tipo de aplicativo",
      "Uma instrução enviada a uma IA",
      "Uma peça de computador",
      "Uma linguagem de programação"
    ],
    correct: 1,
    explanation: "Prompt é uma instrução ou solicitação enviada a uma ferramenta de IA."
  },
  {
    question: "O que é IA generativa?",
    answers: [
      "Uma IA que apenas calcula",
      "Uma IA que não utiliza dados",
      "Uma tecnologia que pode gerar conteúdos",
      "Um tipo de internet"
    ],
    correct: 2,
    explanation: "A IA generativa pode produzir textos, imagens, áudios e outros conteúdos."
  },
  {
    question: "Qual cuidado devemos ter ao utilizar IA?",
    answers: [
      "Acreditar em tudo",
      "Compartilhar senhas",
      "Ignorar as fontes",
      "Verificar as informações"
    ],
    correct: 3,
    explanation: "A IA pode errar. Sempre confira informações importantes."
  },
  {
    question: "O que é visão computacional?",
    answers: [
      "Uma tecnologia que analisa imagens",
      "Um tipo de monitor",
      "Um aplicativo de desenho",
      "Uma câmera comum"
    ],
    correct: 0,
    explanation: "A visão computacional permite que sistemas analisem imagens e vídeos."
  },
  {
    question: "Qual ferramenta utiliza inteligência artificial?",
    answers: [
      "Calculadora simples",
      "ChatGPT",
      "Bloco de notas",
      "Relógio analógico"
    ],
    correct: 1,
    explanation: "O ChatGPT é uma ferramenta que utiliza modelos de inteligência artificial."
  },
  {
    question: "A inteligência artificial pode cometer erros?",
    answers: [
      "Não, nunca",
      "Somente quando está desligada",
      "Sim, pode produzir informações incorretas",
      "Somente em computadores antigos"
    ],
    correct: 2,
    explanation: "Sistemas de IA podem apresentar erros e informações imprecisas."
  },
  {
    question: "Qual é uma atitude responsável ao usar IA?",
    answers: [
      "Usar sem pensar",
      "Copiar tudo sem verificar",
      "Compartilhar dados pessoais",
      "Utilizar com senso crítico"
    ],
    correct: 3,
    explanation: "O uso responsável envolve senso crítico, privacidade e verificação."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const progressBar = document.getElementById("progressBar");
const resultElement = document.getElementById("result");

function loadQuestion() {
  answered = false;

  const question = questions[currentQuestion];

  questionNumber.textContent =
    `Questão ${currentQuestion + 1} de ${questions.length}`;

  scoreElement.textContent = `Acertos: ${score}`;

  questionElement.textContent = question.question;

  feedbackElement.textContent = "";
  answersElement.innerHTML = "";

  progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  nextButton.disabled = true;
  nextButton.classList.remove("hidden");

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersElement.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const question = questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && index !== question.correct) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === question.correct) {
    score++;
    feedbackElement.textContent = "Resposta correta! " + question.explanation;
  } else {
    feedbackElement.textContent = "Não foi dessa vez. " + question.explanation;
  }

  scoreElement.textContent = `Acertos: ${score}`;
  nextButton.disabled = false;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "Ver resultado";
  }
}

function showResult() {
  questionElement.textContent = "Desafio concluído!";
  answersElement.innerHTML = "";
  feedbackElement.textContent = "";
  nextButton.classList.add("hidden");

  let message;

  if (score === 10) {
    message = "Excelente! Você dominou o conteúdo.";
  } else if (score >= 7) {
    message = "Muito bem! Você demonstrou ótimo conhecimento.";
  } else if (score >= 5) {
    message = "Bom trabalho! Continue aprendendo.";
  } else {
    message = "Continue estudando. O conhecimento vem com a prática.";
  }

  resultElement.classList.remove("hidden");

  resultElement.innerHTML = `
    <h3>Você acertou ${score} de ${questions.length} questões!</h3>
    <p>${message}</p>
    <button class="btn primary" id="restartQuiz">Refazer quiz</button>
  `;

  document.getElementById("restartQuiz").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  resultElement.classList.add("hidden");
  nextButton.textContent = "Próxima questão";

  loadQuestion();
}

nextButton.addEventListener("click", () => {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
});

loadQuestion();
