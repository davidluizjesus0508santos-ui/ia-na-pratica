
/* =====================================
   IA NA PRÁTICA 3.0
   ASSISTENTE + QUIZ
===================================== */


/* =====================================
   ASSISTENTE IA
===================================== */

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

async function getAnswer(question) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ question })
    });

    if (!response.ok) {
      throw new Error("Falha na conexão");
    }

    const data = await response.json();

    return data.answer ||
      "Não consegui gerar uma resposta.";
  } catch (error) {
    return "A conexão com o modelo de IA ainda não está configurada. O servidor precisa ser conectado para eu responder perguntas livremente.";
  }
}

if (chatForm && chatInput && chatMessages) {
  chatForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const question = chatInput.value.trim();

    if (!question) return;

    addMessage(question, "user");

    chatInput.value = "";
    chatInput.disabled = true;

    const loadingMessage = document.createElement("div");
    loadingMessage.className = "message bot";
    loadingMessage.textContent = "Pensando...";
    chatMessages.appendChild(loadingMessage);

    const answer = await getAnswer(question);

    loadingMessage.textContent = answer;

    chatInput.disabled = false;
    chatInput.focus();

    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}


/* =====================================
   QUIZ DE INTELIGÊNCIA ARTIFICIAL
===================================== */

const questions = [
  {
    question: "1. O que significa a sigla IA?",
    options: [
      "Internet Avançada",
      "Inteligência Artificial",
      "Informação Automática",
      "Interface Analógica"
    ],
    answer: 1,
    explanation: "IA significa Inteligência Artificial."
  },
  {
    question: "2. O que é um prompt?",
    options: [
      "Um computador",
      "Um programa de edição",
      "Uma instrução enviada à IA",
      "Uma rede social"
    ],
    answer: 2,
    explanation: "Prompt é uma instrução enviada para uma inteligência artificial."
  },
  {
    question: "3. O que é Machine Learning?",
    options: [
      "Aprendizado de máquina",
      "Montagem de computadores",
      "Criação de jogos",
      "Edição de imagens"
    ],
    answer: 0,
    explanation: "Machine Learning permite que sistemas aprendam padrões a partir de dados."
  },
  {
    question: "4. O que é Deep Learning?",
    options: [
      "Um navegador",
      "Uma rede social",
      "Um tipo de hardware",
      "Uma técnica baseada em redes neurais"
    ],
    answer: 3,
    explanation: "Deep Learning utiliza redes neurais artificiais com várias camadas."
  },
  {
    question: "5. Qual é a função da Visão Computacional?",
    options: [
      "Criar senhas",
      "Analisar imagens e vídeos",
      "Aumentar a internet",
      "Editar documentos"
    ],
    answer: 1,
    explanation: "Visão Computacional permite que computadores interpretem imagens e vídeos."
  },
  {
    question: "6. O que significa NLP?",
    options: [
      "Nova Linguagem de Programação",
      "Núcleo de Leitura Pessoal",
      "Processamento de Linguagem Natural",
      "Programa Nacional de Links"
    ],
    answer: 2,
    explanation: "NLP é a sigla em inglês para Processamento de Linguagem Natural."
  },
  {
    question: "7. Quem desenvolveu o ChatGPT?",
    options: [
      "Microsoft",
      "Google",
      "Apple",
      "OpenAI"
    ],
    answer: 3,
    explanation: "O ChatGPT foi desenvolvido pela OpenAI."
  },
  {
    question: "8. Qual é um exemplo de uso da IA na medicina?",
    options: [
      "Auxiliar na análise de exames",
      "Substituir todos os médicos",
      "Fabricar hospitais",
      "Eliminar consultas"
    ],
    answer: 0,
    explanation: "A IA pode auxiliar profissionais na análise de exames e informações médicas."
  },
  {
    question: "9. Qual cuidado devemos ter ao usar IA?",
    options: [
      "Acreditar em tudo",
      "Compartilhar senhas",
      "Verificar as informações recebidas",
      "Ignorar as fontes"
    ],
    answer: 2,
    explanation: "A IA pode cometer erros. É importante verificar as informações."
  },
  {
    question: "10. A inteligência artificial pode aprender padrões?",
    options: [
      "Não, nunca",
      "Sim, usando dados e métodos de aprendizado",
      "Somente quando está desligada",
      "Apenas em videogames"
    ],
    answer: 1,
    explanation: "Diversos sistemas de IA identificam padrões a partir de dados."
  }
];


/* =====================================
   CONTROLE DO QUIZ
===================================== */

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

  questionNumber.textContent =
    `Pergunta ${currentQuestion + 1} de ${questions.length}`;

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

        quizResult.textContent =
          "Correto! " + item.explanation;

        quizResult.style.color = "#55d99a";
      } else {
        quizResult.textContent =
          "Resposta incorreta. " + item.explanation;

        quizResult.style.color = "#ff8585";
      }

      Array.from(optionsContainer.children).forEach(
        function(optionButton, i) {
          optionButton.disabled = true;

          if (i === item.answer) {
            optionButton.style.borderColor = "#55d99a";

            optionButton.style.background =
              "rgba(85, 217, 154, 0.12)";
          } else if (i === index) {
            optionButton.style.borderColor = "#ff8585";
          }
        }
      );

      nextButton.hidden = false;

      nextButton.textContent =
        currentQuestion === questions.length - 1
          ? "Ver resultado"
          : "Próxima pergunta";
    });

    optionsContainer.appendChild(button);
  });
}


/* =====================================
   RESULTADO DO QUIZ
===================================== */

function finishQuiz() {
  questionNumber.textContent = "Quiz concluído!";

  questionTitle.textContent =
    `Você acertou ${score} de ${questions.length}!`;

  optionsContainer.innerHTML = "";

  const percentage = score * 10;

  quizResult.textContent =
    `${percentage}% de aproveitamento. ` +
    (
      score === 10
        ? "Excelente! Você dominou o conteúdo!"
        : score >= 7
        ? "Muito bem! Você está aprendendo bastante."
        : score >= 5
        ? "Bom esforço! Continue estudando."
        : "Continue praticando. Você consegue melhorar!"
    );

  nextButton.hidden = false;
  nextButton.textContent = "Refazer quiz";
}


/* =====================================
   BOTÃO PRÓXIMA PERGUNTA
===================================== */

if (
  questionTitle &&
  questionNumber &&
  optionsContainer &&
  quizResult &&
  nextButton
) {
  nextButton.addEventListener("click", function() {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      showQuestion();

    } else if (currentQuestion === questions.length - 1) {
      currentQuestion++;
      finishQuiz();

    } else {
      currentQuestion = 0;
      score = 0;
      showQuestion();
    }
  });

  showQuestion();
}
