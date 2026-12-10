
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MENU MOBILE
  // =====================================

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  menuBtn.addEventListener("click", () => {
    const opened = nav.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", opened);
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });


  // =====================================
  // COPIAR PROMPTS
  // =====================================

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Prompt copiado com sucesso!");
    } catch (error) {
      const temporaryInput = document.createElement("textarea");

      temporaryInput.value = text;
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";

      document.body.appendChild(temporaryInput);
      temporaryInput.select();

      try {
        document.execCommand("copy");
        showToast("Prompt copiado com sucesso!");
      } catch (copyError) {
        showToast("Não foi possível copiar. Selecione o texto manualmente.");
      }

      temporaryInput.remove();
    }
  }

  document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", () => {
      const prompt = button.dataset.copy;

      if (prompt) {
        copyText(prompt);
      }
    });
  });


  // =====================================
  // QUIZ DE INTELIGÊNCIA ARTIFICIAL
  // =====================================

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
      question: "Qual é o principal objetivo do Machine Learning?",
      answers: [
        "Criar computadores físicos",
        "Aumentar a velocidade da internet",
        "Identificar padrões a partir de dados",
        "Substituir todos os programas"
      ],
      correct: 2,
      explanation: "Machine Learning permite que sistemas aprendam padrões a partir de dados."
    },
    {
      question: "Qual área da IA trabalha com imagens e vídeos?",
      answers: [
        "Visão Computacional",
        "Processamento de Texto",
        "Robótica Industrial",
        "Tradução Automática"
      ],
      correct: 0,
      explanation: "A Visão Computacional analisa imagens e vídeos."
    },
    {
      question: "O que é um prompt?",
      answers: [
        "Um tipo de computador",
        "Uma linguagem de programação",
        "Um equipamento eletrônico",
        "Uma instrução enviada a uma ferramenta de IA"
      ],
      correct: 3,
      explanation: "Prompt é uma instrução ou comando fornecido a um sistema."
    },
    {
      question: "Qual destas é uma aplicação de IA na medicina?",
      answers: [
        "Construir hospitais sem pessoas",
        "Auxiliar na análise de exames",
        "Eliminar todos os médicos",
        "Produzir medicamentos automaticamente em qualquer situação"
      ],
      correct: 1,
      explanation: "A IA pode auxiliar profissionais na análise de exames e informações médicas."
    },
    {
      question: "O que caracteriza a IA generativa?",
      answers: [
        "Apenas calcula números",
        "Funciona somente em robôs",
        "Pode produzir novos conteúdos",
        "Não utiliza dados"
      ],
      correct: 2,
      explanation: "A IA generativa pode criar textos, imagens, áudios e outros conteúdos."
    },
    {
      question: "Qual é um cuidado importante ao utilizar ferramentas de IA?",
      answers: [
        "Compartilhar senhas para melhorar respostas",
        "Acreditar em tudo que a ferramenta diz",
        "Evitar conferir as informações",
        "Proteger dados pessoais e verificar resultados"
      ],
      correct: 3,
      explanation: "É importante proteger a privacidade e conferir informações importantes."
    },
    {
      question: "Qual área trabalha com a interpretação da linguagem humana?",
      answers: [
        "Processamento de Linguagem Natural",
        "Visão Computacional",
        "Mecânica Industrial",
        "Geometria Digital"
      ],
      correct: 0,
      explanation: "O Processamento de Linguagem Natural trabalha com textos e linguagem humana."
    },
    {
      question: "Como a IA pode ajudar na agricultura?",
      answers: [
        "Fazendo chover sob comando",
        "Analisando plantações e dados agrícolas",
        "Eliminando a necessidade de água",
        "Transformando plantas em máquinas"
      ],
      correct: 1,
      explanation: "A IA pode ajudar a monitorar plantações e analisar dados agrícolas."
    },
    {
      question: "A inteligência artificial pode cometer erros?",
      answers: [
        "Não, nunca",
        "Somente quando está desligada",
        "Sim, por isso seus resultados precisam ser avaliados",
        "Não, porque sempre sabe tudo"
      ],
      correct: 2,
      explanation: "Sistemas de IA podem apresentar erros e informações incorretas."
    }
  ];

  const questionCounter = document.getElementById("questionCounter");
  const scoreLabel = document.getElementById("scoreLabel");
  const progressBar = document.getElementById("progressBar");
  const questionText = document.getElementById("questionText");
  const answersContainer = document.getElementById("answers");
  const feedback = document.getElementById("feedback");
  const nextButton = document.getElementById("nextQuestion");

  const quizContent = document.getElementById("quizContent");
  const quizResult = document.getElementById("quizResult");

  const resultTitle = document.getElementById("resultTitle");
  const resultText = document.getElementById("resultText");
  const finalScore = document.getElementById("finalScore");
  const restartButton = document.getElementById("restartQuiz");

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionCounter.textContent =
      `QUESTÃO ${String(currentQuestion + 1).padStart(2, "0")} DE 10`;

    scoreLabel.textContent = `PONTOS: ${score}`;

    progressBar.style.width =
      `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionText.textContent = question.question;

    answersContainer.innerHTML = "";
    feedback.textContent = "Escolha uma alternativa.";

    nextButton.disabled = true;

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");

      button.className = "answer-btn";
      button.textContent =
        `${String.fromCharCode(65 + index)}) ${answer}`;

      button.addEventListener("click", () => {
        checkAnswer(index);
      });

      answersContainer.appendChild(button);
    });

    nextButton.textContent =
      currentQuestion === questions.length - 1
        ? "Ver resultado →"
        : "Próxima questão →";
  }

  function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answersContainer.querySelectorAll(".answer-btn");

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
      feedback.textContent = "Resposta correta! " + question.explanation;
    } else {
      feedback.textContent = "Não foi dessa vez. " + question.explanation;
    }

    scoreLabel.textContent = `PONTOS: ${score}`;
    nextButton.disabled = false;
  }

  function showResult() {
    quizContent.classList.add("hidden");
    quizResult.classList.remove("hidden");

    finalScore.textContent = `${score}/10`;

    if (score === 10) {
      resultTitle.textContent = "Conhecimento máximo!";
      resultText.textContent =
        "Você acertou todas as questões. Excelente domínio dos conceitos!";
    } else if (score >= 7) {
      resultTitle.textContent = "Muito bom!";
      resultText.textContent =
        "Você demonstrou um ótimo conhecimento sobre inteligência artificial.";
    } else if (score >= 4) {
      resultTitle.textContent = "Bom começo!";
      resultText.textContent =
        "Você já conhece alguns conceitos. Continue explorando o conteúdo!";
    } else {
      resultTitle.textContent = "Hora de explorar mais!";
      resultText.textContent =
        "Volte às seções do site, revise os conceitos e tente novamente.";
    }

    progressBar.style.width = "100%";
    questionCounter.textContent = "QUIZ CONCLUÍDO";
    scoreLabel.textContent = `PONTOS: ${score}`;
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

  restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    answered = false;

    quizResult.classList.add("hidden");
    quizContent.classList.remove("hidden");

    loadQuestion();
  });

  loadQuestion();


  // =====================================
  // ANO AUTOMÁTICO NO RODAPÉ
  // =====================================

  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      `© ${new Date().getFullYear()} IA na Prática. Projeto educativo.`;
  }

});
