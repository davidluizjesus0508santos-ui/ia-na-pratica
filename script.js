
document.addEventListener("DOMContentLoaded", () => {

  // MENU MOBILE
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
      });
    });
  }

  // COPIAR PROMPTS
  const copyButtons = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("toast");

  copyButtons.forEach(button => {
    button.addEventListener("click", async () => {
      const prompt = button.dataset.prompt;

      if (!prompt) return;

      try {
        await navigator.clipboard.writeText(prompt);

        if (toast) {
          toast.textContent = "Prompt copiado!";
          toast.classList.add("show");

          setTimeout(() => {
            toast.classList.remove("show");
          }, 2000);
        }

        button.textContent = "Copiado!";
        setTimeout(() => {
          button.textContent = "Copiar prompt";
        }, 1500);

      } catch {
        alert("Não foi possível copiar. Tente novamente.");
      }
    });
  });

  // QUIZ
  const questions = [
    {
      question: "O que significa a sigla IA?",
      answers: [
        "Internet Avançada",
        "Inteligência Artificial",
        "Informação Automática",
        "Interface Adaptável"
      ],
      correct: 1,
      explanation: "IA significa Inteligência Artificial."
    },
    {
      question: "O que é Machine Learning?",
      answers: [
        "Um tipo de computador",
        "Um jogo eletrônico",
        "Aprendizado de máquina",
        "Um programa de desenho"
      ],
      correct: 2,
      explanation: "Machine Learning permite que sistemas aprendam padrões usando dados."
    },
    {
      question: "Qual é uma aplicação da IA?",
      answers: [
        "Recomendar vídeos",
        "Fabricar papel manualmente",
        "Pintar paredes sozinho sem tecnologia",
        "Trocar uma tomada"
      ],
      correct: 0,
      explanation: "Plataformas usam IA para recomendar conteúdos."
    },
    {
      question: "O que é um algoritmo?",
      answers: [
        "Uma peça de computador",
        "Uma sequência de instruções",
        "Um tipo de bateria",
        "Uma rede social"
      ],
      correct: 1,
      explanation: "Algoritmos são conjuntos de instruções para resolver problemas."
    },
    {
      question: "O que é reconhecimento facial?",
      answers: [
        "Editar fotografias",
        "Reconhecer pessoas pela voz",
        "Identificar rostos em imagens",
        "Criar senhas"
      ],
      correct: 2,
      explanation: "É uma tecnologia que analisa características de rostos."
    },
    {
      question: "O que é IA generativa?",
      answers: [
        "Uma IA que cria conteúdos",
        "Um antivírus",
        "Um tipo de teclado",
        "Um sistema de impressão"
      ],
      correct: 0,
      explanation: "IA generativa pode criar textos, imagens, sons e outros conteúdos."
    },
    {
      question: "Qual é uma atitude responsável ao usar IA?",
      answers: [
        "Acreditar em tudo que ela diz",
        "Compartilhar qualquer informação",
        "Verificar as informações",
        "Nunca questionar os resultados"
      ],
      correct: 2,
      explanation: "A IA pode cometer erros. Sempre confira informações importantes."
    },
    {
      question: "O que é processamento de linguagem natural?",
      answers: [
        "Uma tecnologia para entender e trabalhar com linguagem humana",
        "Um editor de fotos",
        "Um sistema de iluminação",
        "Um jogo de computador"
      ],
      correct: 0,
      explanation: "Essa área permite que computadores trabalhem com textos e linguagem humana."
    },
    {
      question: "A IA pode ajudar na educação?",
      answers: [
        "Não, nunca",
        "Sim, apoiando estudos e explicações",
        "Somente em jogos",
        "Apenas em computadores antigos"
      ],
      correct: 1,
      explanation: "A IA pode ajudar a explicar conteúdos e apoiar atividades de aprendizagem."
    },
    {
      question: "A inteligência artificial substitui completamente o pensamento humano?",
      answers: [
        "Sim, em todas as situações",
        "Sim, porque nunca erra",
        "Não, ela é uma ferramenta criada por pessoas",
        "Não, porque não funciona"
      ],
      correct: 2,
      explanation: "A IA é uma ferramenta. O pensamento crítico e as decisões humanas continuam importantes."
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

  if (!questionText || !answersContainer || !nextButton) {
    console.error("Erro: elementos do quiz não encontrados. Confira os IDs no HTML.");
    return;
  }

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
    scoreLabel.textContent = `Acertos: ${score}`;
    progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;

    questionText.textContent = question.question;
    answersContainer.innerHTML = "";
    feedback.textContent = "";
    feedback.className = "feedback";

    nextButton.disabled = true;
    nextButton.textContent = currentQuestion === questions.length - 1
      ? "Ver resultado"
      : "Próxima pergunta";

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "answer-btn";
      button.textContent = answer;

      button.addEventListener("click", () => selectAnswer(index));

      answersContainer.appendChild(button);
    });
  }

  function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const answerButtons = answersContainer.querySelectorAll(".answer-btn");

    answerButtons.forEach((button, index) => {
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
      feedback.classList.add("correct-feedback");
    } else {
      feedback.textContent = "Não foi dessa vez! " + question.explanation;
      feedback.classList.add("wrong-feedback");
    }

    scoreLabel.textContent = `Acertos: ${score}`;
    nextButton.disabled = false;
  }

  function showResult() {
    quizContent.hidden = true;
    quizResult.hidden = false;

    progressBar.style.width = "100%";
    finalScore.textContent = `${score}/${questions.length}`;

    if (score === 10) {
      resultTitle.textContent = "Excelente!";
      resultText.textContent = "Você acertou todas as perguntas. Domina muito bem os conceitos de IA!";
    } else if (score >= 7) {
      resultTitle.textContent = "Muito bem!";
      resultText.textContent = "Você tem um bom conhecimento sobre inteligência artificial.";
    } else if (score >= 5) {
      resultTitle.textContent = "Bom trabalho!";
      resultText.textContent = "Você está aprendendo. Continue explorando os conteúdos!";
    } else {
      resultTitle.textContent = "Continue estudando!";
      resultText.textContent = "Revise os conteúdos e tente novamente. Aprender também é errar.";
    }
  }

  nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  });

  if (restartButton) {
    restartButton.addEventListener("click", () => {
      currentQuestion = 0;
      score = 0;

      quizContent.hidden = false;
      quizResult.hidden = true;

      loadQuestion();
    });
  }

  loadQuestion();

});
