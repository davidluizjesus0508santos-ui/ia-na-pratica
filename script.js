
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAnswer(question) {
  const q = question.toLowerCase();

  if (q.includes("microlins")) {
    return "A Microlins é uma rede brasileira de escolas de cursos profissionalizantes. Ela oferece cursos em áreas como informática, administração e desenvolvimento profissional.";
  }

  if (q.includes("machine learning")) {
    return "Machine Learning é uma área da inteligência artificial em que sistemas aprendem padrões a partir de dados.";
  }

  if (q.includes("deep learning")) {
    return "Deep Learning é uma técnica de inteligência artificial que utiliza redes neurais artificiais com várias camadas.";
  }

  if (q.includes("visão computacional") || q.includes("visao computacional")) {
    return "Visão Computacional é uma área da IA que permite aos computadores analisar e interpretar imagens e vídeos.";
  }

  if (q.includes("nlp") || q.includes("linguagem natural")) {
    return "Processamento de Linguagem Natural é uma área da IA que permite aos computadores trabalhar com a linguagem humana.";
  }

  if (q.includes("inteligência artificial") || q.includes("inteligencia artificial") || q === "ia") {
    return "Inteligência Artificial é uma área da tecnologia que desenvolve sistemas capazes de realizar tarefas como compreender textos, reconhecer imagens e identificar padrões.";
  }

  if (q.includes("chatgpt")) {
    return "ChatGPT é um assistente de inteligência artificial desenvolvido pela OpenAI. Ele pode explicar assuntos, responder perguntas e ajudar na criação de conteúdos.";
  }

  if (q.includes("prompt")) {
    return "Prompt é uma instrução ou pergunta enviada para uma inteligência artificial. Uma boa instrução costuma ser clara, específica e apresentar contexto.";
  }

  if (q.includes("olá") || q.includes("ola") || q.includes("oi")) {
    return "Olá! Bem-vindo ao IA na Prática! Estou aqui para ajudar você a aprender sobre tecnologia.";
  }

  if (q.includes("obrigado") || q.includes("obrigada")) {
    return "Por nada! Continue explorando e aprendendo sobre tecnologia.";
  }

  return "Ainda não tenho uma resposta programada para essa pergunta. Minha versão atual é uma demonstração educativa, sem conexão com uma API de IA real. Experimente perguntar sobre Microlins, inteligência artificial, prompts ou Machine Learning.";
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const question = chatInput.value.trim();

  if (!question) return;

  addMessage(question, "user");
  chatInput.value = "";

  const answer = getAnswer(question);

  setTimeout(function() {
    addMessage(answer, "bot");
  }, 350);
});

const questions = [
  {
    question: "O que significa a sigla IA?",
    options: ["Internet Avançada", "Inteligência Artificial", "Informação Automática"],
    answer: 1
  },
  {
    question: "Qual destas é uma ferramenta de IA?",
    options: ["ChatGPT", "Calculadora simples", "Bloco de notas"],
    answer: 0
  },
  {
    question: "O que é um prompt?",
    options: ["Um computador", "Uma instrução enviada à IA", "Um tipo de internet"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionTitle = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const optionsContainer = document.getElementById("options");
const quizResult = document.getElementById("quizResult");
const nextButton = document.getElementById("nextQuestion");

function showQuestion() {
  const item = questions[currentQuestion];

  answered = false;
  questionNumber.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
  questionTitle.textContent = item.question;
  quizResult.textContent = "";
  optionsContainer.innerHTML = "";
  nextButton.hidden = true;

  item.options.forEach(function(option, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;

    button.addEventListener("click", function() {
      if (answered) return;

      answered = true;

      const correct = index === item.answer;

      if (correct) {
        score++;
        quizResult.textContent = "Correto! Você acertou.";
        quizResult.style.color = "#55d99a";
      } else {
        quizResult.textContent = `Não foi dessa vez! Resposta correta: ${item.options[item.answer]}.`;
        quizResult.style.color = "#ff8585";
      }

      Array.from(optionsContainer.children).forEach(function(optionButton, i) {
        optionButton.disabled = true;

        if (i === item.answer) {
          optionButton.style.borderColor = "#55d99a";
        }
      });

      nextButton.hidden = false;
      nextButton.textContent = currentQuestion === questions.length - 1
        ? "Ver resultado"
        : "Próxima pergunta";
    });

    optionsContainer.appendChild(button);
  });
}

nextButton.addEventListener("click", function() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    questionNumber.textContent = "Quiz concluído!";
    questionTitle.textContent = `Você acertou ${score} de ${questions.length} perguntas!`;
    optionsContainer.innerHTML = "";
    quizResult.textContent = score === questions.length
      ? "Excelente! Você acertou todas!"
      : "Continue estudando. Conhecimento se constrói!";
    nextButton.textContent = "Refazer quiz";
    nextButton.onclick = function() {
      currentQuestion = 0;
      score = 0;
      nextButton.onclick = null;
      showQuestion();
    };
  }
});

showQuestion();
