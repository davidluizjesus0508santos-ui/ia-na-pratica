
const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const question = document.getElementById("question");

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function answer(q) {
  const text = q.toLowerCase();

  if (text.includes("microlins")) {
    return "Microlins é uma rede de escolas de formação profissional que oferece cursos em áreas como tecnologia e informática.";
  }

  if (text.includes("inteligência artificial") || text.includes("o que é ia")) {
    return "Inteligência Artificial é uma tecnologia que permite que computadores realizem tarefas como interpretar informações, reconhecer padrões e responder perguntas.";
  }

  if (text.includes("algoritmo")) {
    return "Um algoritmo é uma sequência organizada de instruções utilizada para resolver um problema ou realizar uma tarefa.";
  }

  if (text.includes("robótica")) {
    return "Robótica é a área que estuda a criação e utilização de robôs, combinando mecânica, eletrônica e programação.";
  }

  if (text.includes("prompt")) {
    return "Um prompt é uma instrução enviada a uma ferramenta de IA. Quanto mais clara e específica for a instrução, melhor tende a ser a resposta.";
  }

  if (text.includes("segurança")) {
    return "Segurança digital envolve proteger seus dados, utilizar senhas fortes, evitar links suspeitos e preservar sua privacidade.";
  }

  if (text.includes("oi") || text.includes("olá")) {
    return "Olá! Sou a assistente educativa do IA na Prática 3.0. Estou aqui para ajudar você a aprender!";
  }

  if (text.includes("obrigado") || text.includes("obrigada")) {
    return "Por nada! Continue explorando e aprendendo.";
  }

  if (text.includes("fotografia")) {
    return "Fotografia é a arte de registrar imagens por meio da luz. Ela pode ser utilizada para contar histórias, documentar acontecimentos e expressar ideias.";
  }

  return "Ainda não tenho uma resposta cadastrada para esse assunto. Posso ajudar com inteligência artificial, algoritmos, prompts, robótica, fotografia e segurança digital.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const q = question.value.trim();
  if (!q) return;

  addMessage(q, "user");
  question.value = "";

  const reply = answer(q);

  setTimeout(() => {
    addMessage(reply, "bot");
  }, 350);
});

document.getElementById("clearChat").addEventListener("click", () => {
  chat.innerHTML = "";
  addMessage("Conversa reiniciada! Como posso ajudar?", "bot");
});

// LABORATÓRIO DE PROMPTS

document.getElementById("generate").addEventListener("click", () => {
  const topic = document.getElementById("topic").value.trim();
  const details = document.getElementById("details").value.trim();
  const result = document.getElementById("promptResult");

  if (!topic || !details) {
    result.textContent = "Preencha os dois campos para criar seu prompt.";
    return;
  }

  result.textContent =
    "Explique o assunto: " + topic +
    ". " + details +
    ". Organize a resposta em tópicos, apresente exemplos práticos e finalize com um resumo.";
});

document.getElementById("copyPrompt").addEventListener("click", async () => {
  const result = document.getElementById("promptResult").textContent;

  try {
    await navigator.clipboard.writeText(result);
    alert("Prompt copiado!");
  } catch {
    alert("Não foi possível copiar automaticamente. Selecione o texto e copie.");
  }
});

// QUIZ

const questions = [
  {
    q: "O que é Inteligência Artificial?",
    options: [
      "Uma tecnologia que simula capacidades inteligentes",
      "Um tipo de teclado",
      "Um aplicativo de música"
    ],
    correct: 0
  },
  {
    q: "O que é um algoritmo?",
    options: [
      "Uma rede social",
      "Uma sequência de instruções",
      "Um computador"
    ],
    correct: 1
  },
  {
    q: "O que é um prompt?",
    options: [
      "Uma senha",
      "Uma instrução enviada à IA",
      "Um programa de edição"
    ],
    correct: 1
  },
  {
    q: "Qual atitude ajuda na segurança digital?",
    options: [
      "Compartilhar senhas",
      "Abrir qualquer link",
      "Usar senhas fortes"
    ],
    correct: 2
  },
  {
    q: "O que estuda a robótica?",
    options: [
      "Criação e utilização de robôs",
      "Apenas fotografia",
      "História antiga"
    ],
    correct: 0
  }
];

let current = 0;
let points = 0;
let answered = false;

const quizQuestion = document.getElementById("quizQuestion");
const options = document.getElementById("options");
const feedback = document.getElementById("feedback");
const score = document.getElementById("score");
const progress = document.getElementById("progress");
const next = document.getElementById("next");

function showQuestion() {
  answered = false;

  const item = questions[current];

  quizQuestion.textContent = item.q;
  progress.textContent = `Questão ${current + 1} de ${questions.length}`;
  options.innerHTML = "";
  feedback.textContent = "";
  score.textContent = `Pontuação: ${points}`;
  next.hidden = true;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (answered) return;

      answered = true;

      if (index === item.correct) {
        points++;
        feedback.textContent = "Resposta correta! Muito bem!";
      } else {
        feedback.textContent =
          "Resposta incorreta. A resposta correta é: " +
          item.options[item.correct];
      }

      score.textContent = `Pontuação: ${points}`;
      options.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      next.hidden = false;
      next.textContent =
        current === questions.length - 1
          ? "Ver resultado"
          : "Próxima questão";
    });

    options.appendChild(button);
  });
}

next.addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  } else {
    quizQuestion.textContent = "Quiz concluído!";
    progress.textContent = "Resultado final";
    options.innerHTML = "";
    feedback.textContent =
      `Você acertou ${points} de ${questions.length} questões!`;
    score.textContent = "Parabéns por participar!";
    next.textContent = "Refazer quiz";

    next.onclick = () => {
      current = 0;
      points = 0;
      next.onclick = null;
      showQuestion();
    };
  }
});

showQuestion();
