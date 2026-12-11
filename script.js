
document.addEventListener("DOMContentLoaded", () => {
  // MENU MOBILE
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const active = nav.classList.toggle("active");
      menuBtn.setAttribute("aria-expanded", String(active));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // NOTIFICAÇÃO
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  // COPIAR PROMPTS
  document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", async () => {
      const prompt = button.dataset.prompt;
      if (!prompt) return;

      try {
        await navigator.clipboard.writeText(prompt);
        showToast("Prompt copiado!");
      } catch {
        const field = document.createElement("textarea");
        field.value = prompt;
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        showToast(copied ? "Prompt copiado!" : "Não foi possível copiar.");
      }
    });
  });

  // MITOS E VERDADES
  document.querySelectorAll(".myth-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("revealed");
    });
  });

  // QUIZ PRINCIPAL
  const questions = [
    {
      question: "O que significa a sigla IA?",
      answers: ["Internet Avançada", "Inteligência Artificial", "Informação Automática", "Inteligência Analógica"],
      correct: 1,
      explanation: "IA significa Inteligência Artificial."
    },
    {
      question: "Qual é uma das funções do Machine Learning?",
      answers: ["Aprender padrões a partir de dados", "Consertar telas", "Aumentar a internet", "Criar energia"],
      correct: 0,
      explanation: "Machine Learning permite que sistemas aprendam padrões com dados."
    },
    {
      question: "O que é um prompt?",
      answers: ["Um computador", "Uma senha", "Uma instrução enviada à IA", "Um aplicativo de música"],
      correct: 2,
      explanation: "Prompt é a instrução ou pergunta enviada a uma ferramenta de IA."
    },
    {
      question: "Qual atitude é importante ao usar IA?",
      answers: ["Acreditar em tudo", "Compartilhar senhas", "Nunca verificar respostas", "Conferir as informações"],
      correct: 3,
      explanation: "As respostas precisam ser verificadas em fontes confiáveis."
    },
    {
      question: "Qual área trabalha com interpretação de imagens?",
      answers: ["Visão Computacional", "Astronomia", "Literatura", "Música"],
      correct: 0,
      explanation: "Visão Computacional trabalha com análise de imagens e vídeos."
    },
    {
      question: "O que é IA generativa?",
      answers: ["Um tipo de teclado", "Uma tecnologia que pode gerar conteúdos", "Um sistema operacional", "Uma rede social"],
      correct: 1,
      explanation: "IA generativa pode produzir textos, imagens, áudio e outros conteúdos."
    },
    {
      question: "A inteligência artificial pode cometer erros?",
      answers: ["Não, nunca", "Somente à noite", "Sim", "Somente sem internet"],
      correct: 2,
      explanation: "Sistemas de IA podem apresentar informações incorretas."
    },
    {
      question: "Qual é um exemplo de IA no cotidiano?",
      answers: ["Uma cadeira", "Um lápis", "Uma folha de papel", "Recomendações de vídeos"],
      correct: 3,
      explanation: "Plataformas podem usar IA para recomendar conteúdos."
    },
    {
      question: "O que devemos evitar compartilhar em ferramentas de IA?",
      answers: ["Senhas e dados pessoais", "Perguntas escolares", "Temas de estudo", "Dúvidas de matemática"],
      correct: 0,
      explanation: "Dados pessoais e senhas devem ser protegidos."
    },
    {
      question: "A inteligência artificial substitui completamente o pensamento humano?",
      answers: ["Sim, sempre", "Não, o pensamento crítico continua essencial", "Sim, em todas as áreas", "Somente na escola"],
      correct: 1,
      explanation: "A IA pode ajudar, mas a análise e a responsabilidade humanas continuam importantes."
    }
  ];

  const questionCounter = document.getElementById("questionCounter");
  const scoreLabel = document.getElementById("scoreLabel");
  const progressBar = document.getElementById("progressBar");
  const questionText = document.getElementById("questionText");
  const answersContainer = document.getElementById("answers");
  const feedback = document.getElementById("feedback");
  const nextQuestion = document.getElementById("nextQuestion");
  const quizContent = document.getElementById("quizContent");
  const quizResult = document.getElementById("quizResult");
  const resultTitle = document.getElementById("resultTitle");
  const resultText = document.getElementById("resultText");
  const finalScore = document.getElementById("finalScore");
  const restartQuiz = document.getElementById("restartQuiz");

  if (questionCounter && scoreLabel && progressBar && questionText &&
      answersContainer && feedback && nextQuestion && quizContent &&
      quizResult && resultTitle && resultText && finalScore && restartQuiz) {

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      answered = false;
      const question = questions[currentQuestion];

      questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
      scoreLabel.textContent = `Acertos: ${score}`;
      progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
      questionText.textContent = question.question;
      feedback.textContent = "";
      answersContainer.innerHTML = "";
      nextQuestion.disabled = true;
      nextQuestion.textContent = currentQuestion === questions.length - 1
        ? "Ver resultado"
        : "Próxima pergunta";

      question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.type = "button";
        button.textContent = answer;

        button.addEventListener("click", () => selectAnswer(index, button));
        answersContainer.appendChild(button);
      });
    }

    function selectAnswer(index, selectedButton) {
      if (answered) return;
      answered = true;

      const question = questions[currentQuestion];
      const buttons = answersContainer.querySelectorAll(".answer-btn");
      const isCorrect = index === question.correct;

      if (isCorrect) {
        score++;
        selectedButton.classList.add("correct");
        feedback.textContent = `Correto! ${question.explanation}`;
      } else {
        selectedButton.classList.add("wrong");
        buttons[question.correct].classList.add("correct");
        feedback.textContent = `Não foi dessa vez. ${question.explanation}`;
      }

      buttons.forEach(button => button.disabled = true);
      scoreLabel.textContent = `Acertos: ${score}`;
      nextQuestion.disabled = false;
    }

    function showResult() {
      quizContent.hidden = true;
      quizResult.hidden = false;
      progressBar.style.width = "100%";
      finalScore.textContent = `${score}/${questions.length}`;

      if (score === 10) {
        resultTitle.textContent = "Desempenho excelente!";
        resultText.textContent = "Você acertou todas as perguntas. Seu conhecimento sobre IA está em ótimo nível.";
      } else if (score >= 7) {
        resultTitle.textContent = "Muito bom!";
        resultText.textContent = "Você demonstrou que entendeu boa parte dos conceitos.";
      } else if (score >= 5) {
        resultTitle.textContent = "Bom começo!";
        resultText.textContent = "Você já conhece alguns conceitos. Revise os conteúdos e tente novamente.";
      } else {
        resultTitle.textContent = "Hora de aprender mais!";
        resultText.textContent = "Volte às seções do site, revise os conceitos e faça o quiz novamente.";
      }
    }

    nextQuestion.addEventListener("click", () => {
      if (!answered) return;

      if (currentQuestion === questions.length - 1) {
        showResult();
      } else {
        currentQuestion++;
        renderQuestion();
      }
    });

    restartQuiz.addEventListener("click", () => {
      currentQuestion = 0;
      score = 0;
      quizResult.hidden = true;
      quizContent.hidden = false;
      renderQuestion();
    });

    renderQuestion();
  }

  // DESAFIOS
  const challenges = [
    {
      question: "Uma ferramenta de IA apresenta uma informação histórica. O que você deve fazer?",
      answers: ["Copiar sem conferir", "Verificar em fontes confiáveis", "Compartilhar imediatamente", "Ignorar todas as fontes"],
      correct: 1,
      explanation: "Verificar informações ajuda a evitar a divulgação de erros."
    },
    {
      question: "Você precisa criar um prompt melhor. O que ajuda?",
      answers: ["Escrever algo sem contexto", "Usar somente uma palavra", "Explicar objetivo e formato desejado", "Não explicar a tarefa"],
      correct: 2,
      explanation: "Contexto, objetivo e formato ajudam a deixar a instrução mais clara."
    },
    {
      question: "Qual informação não deve ser compartilhada sem necessidade?",
      answers: ["Uma dúvida de geografia", "Um tema de estudo", "Uma pergunta sobre ciência", "Sua senha pessoal"],
      correct: 3,
      explanation: "Senhas são informações privadas e devem ser protegidas."
    },
    {
      question: "Uma imagem criada por IA parece uma fotografia real. Qual atitude é responsável?",
      answers: ["Verificar sua origem antes de divulgar", "Afirmar que é real", "Inventar uma fonte", "Ignorar o contexto"],
      correct: 0,
      explanation: "É importante verificar a origem e o contexto de imagens."
    },
    {
      question: "Qual é a melhor maneira de usar IA em uma atividade escolar?",
      answers: ["Pedir para fazer tudo e entregar", "Usar como apoio e produzir seu próprio trabalho", "Não estudar o assunto", "Copiar qualquer resposta"],
      correct: 1,
      explanation: "A IA pode apoiar a aprendizagem, mas você deve compreender e produzir seu próprio trabalho."
    }
  ];

  const challengeCounter = document.getElementById("challengeCounter");
  const challengeScore = document.getElementById("challengeScore");
  const challengeProgress = document.getElementById("challengeProgress");
  const challengeQuestion = document.getElementById("challengeQuestion");
  const challengeAnswers = document.getElementById("challengeAnswers");
  const challengeFeedback = document.getElementById("challengeFeedback");
  const challengeNext = document.getElementById("challengeNext");
  const challengeResult = document.getElementById("challengeResult");
  const challengeResultTitle = document.getElementById("challengeResultTitle");
  const challengeResultText = document.getElementById("challengeResultText");
  const challengeFinalScore = document.getElementById("challengeFinalScore");
  const challengeRestart = document.getElementById("challengeRestart");

  if (challengeCounter && challengeScore && challengeProgress &&
      challengeQuestion && challengeAnswers && challengeFeedback &&
      challengeNext && challengeResult && challengeResultTitle &&
      challengeResultText && challengeFinalScore && challengeRestart) {

    let current = 0;
    let points = 0;
    let completed = false;

    function renderChallenge() {
      completed = false;
      const item = challenges[current];

      challengeCounter.textContent = `Desafio ${current + 1} de ${challenges.length}`;
      challengeScore.textContent = `Acertos: ${points}`;
      challengeProgress.style.width = `${(current / challenges.length) * 100}%`;
      challengeQuestion.textContent = item.question;
      challengeFeedback.textContent = "";
      challengeAnswers.innerHTML = "";
      challengeNext.disabled = true;
      challengeNext.textContent = current === challenges.length - 1
        ? "Ver resultado"
        : "Próximo desafio";

      item.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.type = "button";
        button.textContent = answer;

        button.addEventListener("click", () => {
          if (completed) return;
          completed = true;

          const correct = index === item.correct;

          if (correct) {
            points++;
            button.classList.add("correct");
            challengeFeedback.textContent = `Muito bem! ${item.explanation}`;
          } else {
            button.classList.add("wrong");
            challengeAnswers.children[item.correct].classList.add("correct");
            challengeFeedback.textContent = `Resposta incorreta. ${item.explanation}`;
          }

          [...challengeAnswers.children].forEach(answerButton => {
            answerButton.disabled = true;
          });

          challengeScore.textContent = `Acertos: ${points}`;
          challengeNext.disabled = false;
        });

        challengeAnswers.appendChild(button);
      });
    }

    function showChallengeResult() {
      challengeQuestion.hidden = true;
      challengeAnswers.hidden = true;
      challengeFeedback.hidden = true;
      challengeNext.hidden = true;
      challengeResult.hidden = false;
      challengeProgress.style.width = "100%";
      challengeFinalScore.textContent = `${points}/${challenges.length}`;

      challengeResultTitle.textContent = points === 5
        ? "Desafios concluídos com excelência!"
        : "Desafios concluídos!";

      challengeResultText.textContent = points >= 4
        ? "Você demonstrou boas escolhas sobre o uso responsável da IA."
        : "Continue estudando os conteúdos e tente novamente.";
    }

    challengeNext.addEventListener("click", () => {
      if (!completed) return;

      if (current === challenges.length - 1) {
        showChallengeResult();
      } else {
        current++;
        renderChallenge();
      }
    });

    challengeRestart.addEventListener("click", () => {
      current = 0;
      points = 0;
      challengeQuestion.hidden = false;
      challengeAnswers.hidden = false;
      challengeFeedback.hidden = false;
      challengeNext.hidden = false;
      challengeResult.hidden = true;
      renderChallenge();
    });

    renderChallenge();
  }

  // BOTÃO VOLTAR AO TOPO
  const backTop = document.getElementById("backTop");

  if (backTop) {
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("visible", window.scrollY > 500);
    });

    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
