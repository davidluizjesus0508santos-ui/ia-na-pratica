
document.addEventListener("DOMContentLoaded", function () {

  // =================================
  // ASSISTENTE EDUCATIVA DEMONSTRATIVA
  // =================================

  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = "message " + type;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getAnswer(question) {
    const q = normalizeText(question);

    if (q.includes("machine learning")) {
      return "Machine Learning, ou aprendizado de máquina, é uma área da IA que permite aos computadores identificar padrões e aprender a partir de dados e exemplos.";
    }

    if (q.includes("deep learning")) {
      return "Deep Learning é uma técnica de aprendizado de máquina que utiliza redes neurais artificiais com várias camadas para identificar padrões complexos.";
    }

    if (q.includes("prompt")) {
      return "Prompt é uma instrução ou pergunta enviada a uma ferramenta de IA. Um bom prompt deve ser claro, específico e explicar o resultado desejado.";
    }

    if (q.includes("chatgpt")) {
      return "ChatGPT é um assistente de inteligência artificial desenvolvido pela OpenAI. Ele pode ajudar com explicações, textos, estudos e organização de ideias.";
    }

    if (q.includes("gemini")) {
      return "Gemini é uma família de modelos e ferramentas de inteligência artificial desenvolvida pelo Google.";
    }

    if (q.includes("copilot")) {
      return "Microsoft Copilot é um assistente de inteligência artificial da Microsoft que ajuda em pesquisas, tarefas e criação de conteúdos.";
    }

    if (q.includes("visao computacional") || q.includes("imagem")) {
      return "Visão Computacional é uma área da IA que permite aos computadores analisar imagens e vídeos, reconhecer objetos e identificar padrões visuais.";
    }

    if (q.includes("nlp") || q.includes("linguagem natural")) {
      return "Processamento de Linguagem Natural, também conhecido como NLP, permite que computadores trabalhem com textos e linguagem humana.";
    }

    if (q.includes("ia generativa") || q.includes("generativa")) {
      return "IA Generativa é uma tecnologia capaz de produzir conteúdos como textos, imagens, áudios e outros materiais a partir de instruções.";
    }

    if (q.includes("medicina") || q.includes("saude")) {
      return "A inteligência artificial pode auxiliar profissionais da saúde na análise de exames, organização de informações e pesquisas científicas.";
    }

    if (q.includes("perigo") || q.includes("risco") || q.includes("seguranca")) {
      return "A IA exige responsabilidade. Não compartilhe informações pessoais, confira as respostas e não acredite automaticamente em tudo que ela apresenta.";
    }

    if (q.includes("funciona") || q.includes("como surgiu")) {
      return "A inteligência artificial funciona por meio de sistemas computacionais que utilizam dados, algoritmos e diferentes técnicas para realizar tarefas e identificar padrões.";
    }

    if (
      q.includes("o que e ia") ||
      q.includes("o que e inteligencia artificial") ||
      q.includes("inteligencia artificial")
    ) {
      return "Inteligência Artificial é uma área da tecnologia que desenvolve sistemas capazes de realizar tarefas como interpretar textos, reconhecer imagens e identificar padrões.";
    }

    if (
      q.includes("ola") ||
      q === "oi" ||
      q.includes("bom dia") ||
      q.includes("boa tarde") ||
      q.includes("boa noite")
    ) {
      return "Olá! Seja bem-vindo ao IA na Prática! Sou uma assistente educativa demonstrativa. Pode perguntar sobre inteligência artificial e tecnologia!";
    }

    if (q.includes("obrigado") || q.includes("obrigada")) {
      return "Por nada! Continue explorando o universo da inteligência artificial!";
    }

    if (q.includes("quem e voce") || q.includes("seu nome")) {
      return "Sou a assistente educativa do projeto IA na Prática 3.0. Estou aqui para apresentar conceitos e curiosidades sobre inteligência artificial!";
    }

    return "Não encontrei uma resposta específica para essa pergunta na minha base educativa. Experimente perguntar sobre Machine Learning, Deep Learning, ChatGPT, prompts ou inteligência artificial.";
  }

  if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const question = chatInput.value.trim();
      if (!question) return;

      addMessage(question, "user");

      const answer = getAnswer(question);
      chatInput.value = "";

      window.setTimeout(function() {
        addMessage(answer, "bot");
      }, 300);

      chatInput.focus();
    });
  }


  // =================================
  // PERGUNTAS DO QUIZ
  // =================================

  const questions = [
    {
      question: "1. O que significa a sigla IA?",
      options: ["Internet Avançada", "Inteligência Artificial", "Informação Automática", "Interface Analógica"],
      answer: 1,
      explanation: "IA significa Inteligência Artificial."
    },
    {
      question: "2. O que é um prompt?",
      options: ["Um computador", "Um programa de edição", "Uma instrução enviada à IA", "Uma rede social"],
      answer: 2,
      explanation: "Prompt é uma instrução enviada para uma inteligência artificial."
    },
    {
      question: "3. O que é Machine Learning?",
      options: ["Aprendizado de máquina", "Montagem de computadores", "Criação de jogos", "Edição de imagens"],
      answer: 0,
      explanation: "Machine Learning permite que sistemas aprendam padrões a partir de dados."
    },
    {
      question: "4. O que é Deep Learning?",
      options: ["Um navegador", "Uma rede social", "Um tipo de hardware", "Uma técnica baseada em redes neurais"],
      answer: 3,
      explanation: "Deep Learning utiliza redes neurais artificiais com várias camadas."
    },
    {
      question: "5. Qual é a função da Visão Computacional?",
      options: ["Criar senhas", "Analisar imagens e vídeos", "Aumentar a internet", "Editar documentos"],
      answer: 1,
      explanation: "Visão Computacional permite que computadores interpretem imagens e vídeos."
    },
    {
      question: "6. O que significa NLP?",
      options: ["Nova Linguagem de Programação", "Núcleo de Leitura Pessoal", "Processamento de Linguagem Natural", "Programa Nacional de Links"],
      answer: 2,
      explanation: "NLP significa Processamento de Linguagem Natural."
    },
    {
      question: "7. Quem desenvolveu o ChatGPT?",
      options: ["Microsoft", "Google", "Apple", "OpenAI"],
      answer: 3,
      explanation: "O ChatGPT foi desenvolvido pela OpenAI."
    },
    {
      question: "8. Qual é um exemplo de uso da IA na medicina?",
      options: ["Auxiliar na análise de exames", "Substituir todos os médicos", "Fabricar hospitais", "Eliminar consultas"],
      answer: 0,
      explanation: "A IA pode auxiliar profissionais na análise de exames."
    },
    {
      question: "9. Qual cuidado devemos ter ao usar IA?",
      options: ["Acreditar em tudo", "Compartilhar senhas", "Verificar as informações recebidas", "Ignorar as fontes"],
      answer: 2,
      explanation: "A IA pode cometer erros. É importante verificar as informações."
    },
    {
      question: "10. A inteligência artificial pode aprender padrões?",
      options: ["Não, nunca", "Sim, usando dados e métodos de aprendizado", "Somente quando está desligada", "Apenas em videogames"],
      answer: 1,
      explanation: "Diversos sistemas de IA identificam padrões a partir de dados."
    }
  ];


  // =================================
  // CONTROLE DO QUIZ
  // =================================

  let currentQuestion = 0;
  let score = 0;
  let answered = false;
  let finished = false;

  const questionTitle = document.getElementById("question");
  const questionNumber = document.getElementById("questionNumber");
  const optionsContainer = document.getElementById("options");
  const quizResult = document.getElementById("quizResult");
  const nextButton = document.getElementById("nextQuestion");

  function showQuestion() {
    const item = questions[currentQuestion];

    answered = false;
    finished = false;

    questionNumber.textContent =
      "Pergunta " + (currentQuestion + 1) + " de " + questions.length;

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
          quizResult.textContent = "Correto! " + item.explanation;
          quizResult.style.color = "#55d99a";
        } else {
          quizResult.textContent = "Resposta incorreta. " + item.explanation;
          quizResult.style.color = "#ff8585";
        }

        Array.from(optionsContainer.children).forEach(function(optionButton, i) {
          optionButton.disabled = true;

          if (i === item.answer) {
            optionButton.style.borderColor = "#55d99a";
            optionButton.style.background = "rgba(85, 217, 154, 0.12)";
          } else if (i === index) {
            optionButton.style.borderColor = "#ff8585";
          }
        });

        nextButton.hidden = false;
        nextButton.textContent =
          currentQuestion === questions.length - 1
            ? "Ver resultado"
            : "Próxima pergunta";
      });

      optionsContainer.appendChild(button);
    });
  }


  // =================================
  // RESULTADO FINAL
  // =================================

  function finishQuiz() {
    finished = true;

    questionNumber.textContent = "QUIZ CONCLUÍDO!";
    questionTitle.textContent =
      "Você acertou " + score + " de " + questions.length + "!";

    optionsContainer.innerHTML = "";

    const percentage = score * 10;

    quizResult.style.color = "#36d5ed";
    quizResult.textContent =
      percentage + "% de aproveitamento. " +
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


  // =================================
  // NAVEGAÇÃO DO QUIZ
  // =================================

  if (
    questionTitle &&
    questionNumber &&
    optionsContainer &&
    quizResult &&
    nextButton
  ) {
    nextButton.addEventListener("click", function() {
      if (finished) {
        currentQuestion = 0;
        score = 0;
        showQuestion();
        return;
      }

      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
      } else {
        finishQuiz();
      }
    });

    showQuestion();
  }

});
